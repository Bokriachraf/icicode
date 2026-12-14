import express from 'express'
import crypto from 'crypto'
import DemandeDiagnostic from '../models/demandeDiagnosticModel.js'
import { isAuth, isAdmin } from '../utils.js'

const router = express.Router()

const STATUTS = ['Nouvelle', 'Contactée', 'Planifiée', 'Réalisée', 'Sans réponse', 'Annulée']
const CRENEAUX = ['matin', 'apres-midi', 'soir']
const CANAUX = ['whatsapp', 'appel']
const PAYS = ['TN', 'CA', 'FR']

const FENETRE_SIGNATURE_MS = 5 * 60 * 1000 // tolérance d'horloge entre ScopeArk et ce serveur
const JOURS_MAX = 45 // la date souhaitée doit tomber dans les 45 prochains jours

/**
 * Vérifie que la requête vient bien du SERVEUR de ScopeArk (et pas d'un script quelconque).
 * Signature : HMAC-SHA256( secret, `${timestamp}.${corps brut}` ), en hexadécimal.
 * Le corps brut est conservé par express.json({ verify }) dans server.js.
 */
function signatureValide(req) {
  const secret = process.env.SCOPEARK_LEAD_SECRET
  if (!secret || secret.length < 32) return false // non configuré : on refuse tout

  const ts = req.get('x-scopeark-timestamp')
  const sig = req.get('x-scopeark-signature')
  if (!ts || !sig || !req.rawBody) return false

  const t = Number(ts)
  if (!Number.isFinite(t) || Math.abs(Date.now() - t) > FENETRE_SIGNATURE_MS) return false

  const attendu = crypto
    .createHmac('sha256', secret)
    .update(`${ts}.`)
    .update(req.rawBody)
    .digest('hex')

  const a = Buffer.from(attendu)
  const b = Buffer.from(String(sig))
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

const texte = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

/** Contrôle et nettoie le corps de la demande. Retourne { erreur } ou { data }. */
function lireDemande(body) {
  const prenom = texte(body.prenom, 60)
  if (!prenom) return { erreur: 'Le prénom est requis.' }

  // Numéro : on garde les chiffres et un « + » initial
  const brut = texte(body.tel, 30)
  const tel = (brut.startsWith('+') ? '+' : '') + brut.replace(/\D/g, '')
  if (!/^\+?[0-9]{8,15}$/.test(tel)) return { erreur: 'Numéro de téléphone invalide.' }

  if (body.consentement !== true) {
    return { erreur: 'Le consentement pour être recontacté est requis.' }
  }

  // Date souhaitée (AAAA-MM-JJ) : entre aujourd'hui et JOURS_MAX jours
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texte(body.dateSouhaitee, 10))
  if (!m) return { erreur: 'Date souhaitée invalide.' }
  const dateSouhaitee = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12))
  const hier = Date.now() - 24 * 3600 * 1000
  const limite = Date.now() + JOURS_MAX * 24 * 3600 * 1000
  if (Number.isNaN(dateSouhaitee.getTime()) || dateSouhaitee.getTime() < hier || dateSouhaitee.getTime() > limite) {
    return { erreur: `Choisissez une date dans les ${JOURS_MAX} prochains jours.` }
  }

  const age = Number(body.ageEleve)

  return {
    data: {
      prenom,
      nom: texte(body.nom, 60) || null,
      tel,
      canalPrefere: CANAUX.includes(body.canalPrefere) ? body.canalPrefere : 'whatsapp',
      numeroDuParent: body.numeroDuParent === true,
      pays: PAYS.includes(body.pays) ? body.pays : null,
      ageEleve: Number.isFinite(age) && age >= 5 && age <= 99 ? Math.round(age) : null,
      niveauSouhaite: texte(body.niveauSouhaite, 80) || null,
      dateSouhaitee,
      creneau: CRENEAUX.includes(body.creneau) ? body.creneau : 'soir',
      commentaire: texte(body.commentaire, 500) || null,
      consentement: true,
      consentementDate: new Date(),
      source: 'scopeark',
      // Champs réservés à l'administration : jamais pris dans la requête
      status: 'Nouvelle',
      vu: false,
      commentaireAdmin: null,
      dateDiagnostic: null,
    },
  }
}

// ─── Public (signé par le serveur ScopeArk) ───────────────────────────────────

// POST / — déposer une demande de diagnostic
router.post('/', async (req, res) => {
  if (!signatureValide(req)) {
    return res.status(401).json({ message: 'Requête non autorisée.' })
  }

  const { erreur, data } = lireDemande(req.body || {})
  if (erreur) return res.status(400).json({ message: erreur })

  try {
    // Anti-doublon : même numéro, demande encore « Nouvelle » depuis moins de 24 h
    const depuis = new Date(Date.now() - 24 * 3600 * 1000)
    const doublon = await DemandeDiagnostic.findOne({
      tel: data.tel,
      status: 'Nouvelle',
      createdAt: { $gte: depuis },
    }).select('_id')
    if (doublon) {
      return res.status(200).json({ message: 'Demande déjà enregistrée.', id: doublon._id, doublon: true })
    }

    const demande = await DemandeDiagnostic.create(data)
    res.status(201).json({ message: 'Demande enregistrée.', id: demande._id })
  } catch (error) {
    console.error('Erreur demande diagnostic :', error)
    res.status(500).json({ message: "Erreur lors de l'enregistrement." })
  }
})

// Réveil de Render : ScopeArk appelle ceci à l'ouverture de /diagnostic (aucune donnée)
router.get('/ping', (req, res) => res.json({ ok: true }))

// ─── Admin (routes fixes AVANT /:id) ──────────────────────────────────────────

// GET /admin — toutes les demandes, filtre facultatif ?status=Nouvelle
router.get('/admin', isAuth, isAdmin, async (req, res) => {
  try {
    const filtre = STATUTS.includes(req.query.status) ? { status: req.query.status } : {}
    const demandes = await DemandeDiagnostic.find(filtre).sort({ createdAt: -1 }).limit(500)
    res.json(demandes)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// GET /admin/non-vues — nombre de nouvelles demandes (badge)
router.get('/admin/non-vues', isAuth, isAdmin, async (req, res) => {
  try {
    const count = await DemandeDiagnostic.countDocuments({ vu: false })
    res.json({ count })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// PUT /admin/marque-comme-vu
router.put('/admin/marque-comme-vu', isAuth, isAdmin, async (req, res) => {
  try {
    await DemandeDiagnostic.updateMany({ vu: false }, { $set: { vu: true } })
    res.json({ message: 'Toutes les demandes ont été marquées comme vues' })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// ─── Routes dynamiques /:id (TOUJOURS en dernier) ─────────────────────────────

// PUT /:id/status — statut, commentaire admin, date réelle du diagnostic
router.put('/:id/status', isAuth, isAdmin, async (req, res) => {
  try {
    const demande = await DemandeDiagnostic.findById(req.params.id)
    if (!demande) return res.status(404).json({ message: 'Introuvable' })

    if (req.body.status !== undefined) {
      if (!STATUTS.includes(req.body.status)) {
        return res.status(400).json({ message: 'Statut invalide.' })
      }
      demande.status = req.body.status
    }
    if (typeof req.body.commentaireAdmin === 'string') {
      demande.commentaireAdmin = req.body.commentaireAdmin.slice(0, 1000)
    }
    if (req.body.dateDiagnostic === null || req.body.dateDiagnostic === '') {
      demande.dateDiagnostic = null
    } else if (req.body.dateDiagnostic !== undefined) {
      const d = new Date(req.body.dateDiagnostic)
      if (Number.isNaN(d.getTime())) return res.status(400).json({ message: 'Date invalide.' })
      demande.dateDiagnostic = d
    }
    demande.vu = true

    res.json(await demande.save())
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// DELETE /:id
router.delete('/:id', isAuth, isAdmin, async (req, res) => {
  try {
    const demande = await DemandeDiagnostic.findById(req.params.id)
    if (!demande) return res.status(404).json({ message: 'Introuvable' })
    await demande.deleteOne()
    res.json({ message: 'Demande supprimée' })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

export default router
