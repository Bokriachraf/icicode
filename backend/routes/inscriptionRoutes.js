import express from 'express'
import Inscription from '../models/inscriptionModel.js'
import { isAuth, isAdmin } from '../utils.js'
import User from '../models/userModel.js'
import jwt from 'jsonwebtoken'

const router = express.Router()

/**
 * Vérifie le résumé de diagnostic signé par ScopeArk (JWT HS256, secret partagé).
 * Retourne un objet nettoyé, ou null si : secret absent, case de partage non cochée,
 * signature invalide ou jeton expiré. Aucun champ du jeton n'est copié sans contrôle.
 */
function lireDiagnostic(body) {
  const secret = process.env.SCOPEARK_HANDOFF_SECRET
  if (!secret || body.partageDiagnostic !== true || typeof body.diagnosticToken !== 'string') {
    return null
  }
  try {
    const p = jwt.verify(body.diagnosticToken, secret, { algorithms: ['HS256'], issuer: 'scopeark' })
    return {
      source: 'scopeark',
      pays: ['standard', 'canada', 'france'].includes(p.country) ? p.country : null,
      maitrise: typeof p.mastery === 'string' ? p.mastery.slice(0, 60) : null,
      age: Number(p.age) || null,
      band: typeof p.band === 'string' ? p.band.slice(0, 10) : null,
      niveau: typeof p.level === 'string' ? p.level.slice(0, 120) : null,
      pourcentage: Number(p.pct) || 0,
      domaines: Array.isArray(p.dom)
        ? p.dom.slice(0, 10).map((d) => ({
            domaine: String(d?.k ?? '').slice(0, 30),
            libelle: String(d?.l ?? '').slice(0, 80),
            pourcentage: Number(d?.p) || 0,
            appreciation: String(d?.r ?? '').slice(0, 20),
          }))
        : [],
      plan: Array.isArray(p.plan) ? p.plan.slice(0, 6).map((s) => String(s).slice(0, 200)) : [],
      dateDiagnostic: p.iat ? new Date(p.iat * 1000) : null,
    }
  } catch {
    return null
  }
}

const PAYS_VALIDES = ['TN', 'CA', 'FR']

/**
 * Élèves du Canada et de la France (mineurs) : le parent est le titulaire du compte
 * et doit consentir. Retourne un message d'erreur, ou null si tout est correct.
 * Sans `pays` (parcours tunisien existant) : aucune règle supplémentaire.
 */
function erreurPays(body) {
  const { pays } = body
  if (pays === undefined || pays === null || pays === '') return null
  if (!PAYS_VALIDES.includes(pays)) return 'Pays non pris en charge.'

  // Parent / tuteur obligatoire pour TOUS les pays (Standard, Canada, France)
  const emailOk =
    typeof body.parentEmail === 'string' && /^\S+@\S+\.\S+$/.test(body.parentEmail.trim())
  const nomOk = typeof body.parentNom === 'string' && body.parentNom.trim().length > 0
  if (!emailOk || !nomOk || body.consentementParent !== true) {
    return "Le nom, l'email du parent et son consentement sont requis."
  }
  return null
}

// ─── Routes fixes (TOUJOURS avant /:id) ───────────────────────────────────────

// POST / — créer une inscription
router.post('/', isAuth, async (req, res) => {
  if (!req.user || !req.user._id) {
    return res.status(401).json({ error: 'Utilisateur non authentifié' })
  }
  const erreur = erreurPays(req.body)
  if (erreur) return res.status(400).json({ error: erreur })

  try {
    const newInscription = new Inscription({
      ...req.body,
      user:              req.user._id,
      niveauId:          req.body.niveauId          || null,
      sourceDecouverte:  req.body.sourceDecouverte  || null,
      newsletterConsent: req.body.newsletterConsent || false,
      commentaireEleve:  req.body.commentaireEleve  || null,
      // Champs réservés à l'administration ou au serveur : jamais pris dans la requête
      status:            'En attente',
      vu:                false,
      commentaireAdmin:  null,
      diagnostic:        lireDiagnostic(req.body),
    })
    await newInscription.save()

    const populated = await Inscription.findById(newInscription._id)
      .populate('niveauId', 'nom categorie systeme equivalenceFrance')

    res.status(201).json({ message: 'Inscription enregistrée', inscription: populated })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Erreur lors de l'enregistrement" })
  }
})

// GET /mine — mes inscriptions
router.get('/mine', isAuth, async (req, res) => {
  try {
    const inscription = await Inscription.find({ user: req.user._id })
      .populate('niveauId', 'nom categorie systeme equivalenceFrance')
      .sort({ createdAt: -1 })
    res.json(inscription)
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération des inscriptions' })
  }
})

// PUT /complete — compléter le profil utilisateur
// Utilise findByIdAndUpdate + $set pour éviter la revalidation
// du champ password (absent pour les comptes Google OAuth)
router.put('/complete', isAuth, async (req, res) => {
  const erreur = erreurPays(req.body)
  if (erreur) return res.status(400).json({ message: erreur })

  try {
    const update = {
      $set: {
        nom:                   req.body.nom               ?? undefined,
        prenom:                req.body.prenom            ?? undefined,
        email:                 req.body.email             ?? undefined,
        tel:                   req.body.tel               ?? undefined,
        niveauId:              req.body.niveauId          ?? undefined,
        sourceDecouverte:      req.body.sourceDecouverte  ?? undefined,
        newsletterConsent:     req.body.newsletterConsent ?? undefined,
        pays:                  req.body.pays              ?? undefined,
        ageEleve:              req.body.ageEleve          ?? undefined,
        parentNom:             req.body.parentNom         ?? undefined,
        parentEmail:           req.body.parentEmail       ?? undefined,
        consentementParent:    req.body.consentementParent === true ? true : undefined,
        consentementDate:      req.body.consentementParent === true ? new Date() : undefined,
        isInscriptionComplete: true,
      },
    }

    // Nettoyer les undefined pour ne pas écraser des valeurs existantes
    Object.keys(update.$set).forEach(
      (k) => update.$set[k] === undefined && delete update.$set[k]
    )

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      update,
      {
        new:             true,   // retourner le document mis à jour
        runValidators:   false,  // ne pas revalider password/etc.
      }
    )

    if (!updatedUser) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' })
    }

    console.log(`✅ User ${updatedUser._id} — niveauId: ${updatedUser.niveauId}`)

    res.json({
      _id:                   updatedUser._id,
      name:                  updatedUser.name,
      email:                 updatedUser.email,
      isAdmin:               updatedUser.isAdmin,
      isInscriptionComplete: updatedUser.isInscriptionComplete,
      niveauId:              updatedUser.niveauId,
    })
  } catch (error) {
    console.error('Erreur completion profil:', error)
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// GET /admin — toutes les inscriptions (admin)
router.get('/admin', isAuth, isAdmin, async (req, res) => {
  try {
    const allInscription = await Inscription.find({ user: { $ne: null } })
      .populate('user', 'name email')
      .populate('niveauId', 'nom categorie systeme')
      .sort({ createdAt: -1 })
    res.json(allInscription)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// PUT /admin/marque-comme-vu (admin)
router.put('/admin/marque-comme-vu', isAuth, isAdmin, async (req, res) => {
  try {
    await Inscription.updateMany({ vu: false }, { $set: { vu: true } })
    res.json({ message: 'Toutes les inscriptions ont été marquées comme vues' })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// GET /admin/:id (admin)
router.get('/admin/:id', isAuth, isAdmin, async (req, res) => {
  try {
    const inscription = await Inscription.findById(req.params.id)
      .populate('user', 'name email pays ageEleve parentNom parentEmail consentementParent consentementDate')
      .populate('niveauId', 'nom categorie systeme equivalenceFrance')
    if (!inscription) return res.status(404).json({ message: 'Inscription non trouvée' })
    res.json(inscription)
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération' })
  }
})

// ─── Routes dynamiques /:id (TOUJOURS en dernier) ─────────────────────────────

// GET /:id — détail inscription élève
router.get('/:id', isAuth, async (req, res) => {
  try {
    const inscription = await Inscription.findById(req.params.id)
      .populate('niveauId', 'nom categorie systeme equivalenceFrance')
    if (!inscription) return res.status(404).json({ error: 'Inscription non trouvée' })
    if (inscription.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Accès interdit' })
    }
    res.json(inscription)
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération' })
  }
})

// PUT /:id/status — changer le statut (admin)
router.put('/:id/status', isAuth, isAdmin, async (req, res) => {
  try {
    const inscription = await Inscription.findById(req.params.id)
    if (!inscription) return res.status(404).json({ message: 'Introuvable' })
    inscription.status           = req.body.status           || inscription.status
    inscription.commentaireAdmin = req.body.commentaireAdmin || inscription.commentaireAdmin
    const updated = await inscription.save()
    res.json(updated)
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

// DELETE /:id (admin)
router.delete('/:id', isAuth, isAdmin, async (req, res) => {
  try {
    const inscription = await Inscription.findById(req.params.id)
    if (!inscription) return res.status(404).json({ message: 'Introuvable' })
    await inscription.deleteOne()
    res.json({ message: 'Inscription supprimée' })
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur' })
  }
})

export default router
