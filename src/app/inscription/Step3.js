'use client'

import { useDispatch, useSelector } from 'react-redux'
import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import {
  setInscriptionData,
  submitInscription,
} from '../../redux/actions/inscriptionActions'
import { completeInscription } from '../../redux/actions/userActions'
import { listNiveaux } from '../../redux/actions/niveauActions'
import Loader from '../../components/Loader'
import { lireDiagnosticLocal, effacerDiagnosticLocal } from '../../utils/scopearkDiag'

const CATEGORIES = [
  { key: 'college',    label: 'Collège',    flag: '🏫' },
  { key: 'lycee',      label: 'Lycée',      flag: '🎓' },
  { key: 'universite', label: 'Université', flag: '🏛️' },
]

const SYSTEMES = [
  { key: 'tunisien', label: 'Système Tunisien', flag: '🇹🇳' },
  { key: 'francais', label: 'Système Français', flag: '🇫🇷' },
]

const inputClass =
  'w-full bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.14)] rounded-lg px-4 py-3 text-[15px] text-[var(--brand-white)] placeholder-[rgba(168,200,230,0.35)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-cyan)] focus:border-[var(--brand-cyan)] transition'

/* Champ verrouillé — même look mais non éditable */
const readonlyClass =
  'w-full rounded-lg px-4 py-3 text-[15px] transition cursor-not-allowed'

const labelClass = 'block text-xs font-medium tracking-wide uppercase mb-2'

const PAYS = [
  { key: 'TN', label: 'Standard', flag: '🎓' },
  { key: 'CA', label: 'Canada',  flag: '🇨🇦' },
  { key: 'FR', label: 'France',  flag: '🇫🇷' },
]

/* Systèmes scolaires proposés selon le pays (Tunisie : inchangé) */
const SYSTEMES_PAR_PAYS = {
  TN: SYSTEMES,
  FR: [SYSTEMES[1]],
  CA: [{ key: 'quebecois', label: 'Système Québécois', flag: '🇨🇦' }],
}

const TEL_PAR_PAYS = { TN: '+216', CA: '+1', FR: '+33' }

const selBtn = (active) => ({
  background:  active ? 'rgba(0,255,209,0.1)'       : 'rgba(255,255,255,0.04)',
  borderColor: active ? 'var(--brand-cyan)'          : 'rgba(255,255,255,0.14)',
  color:       active ? 'var(--brand-cyan)'          : 'var(--text-secondary)',
})

/* ─────────────────────────────────────────────────────────
   Extraire nom / prenom / email depuis userInfo
   Gère deux cas :
     1. Register classique  → userInfo.name = "Prénom Nom"
     2. Google OAuth        → userInfo.name peut être le nom
                              complet, userInfo.email fourni
   ──────────────────────────────────────────────────────── */
function parseUserInfo(userInfo) {
  if (!userInfo) return { nom: '', prenom: '', email: '' }

  const email = userInfo.email || ''

  // Si le backend stocke déjà nom/prenom séparément
  if (userInfo.prenom || userInfo.nom) {
    return {
      prenom: userInfo.prenom || '',
      nom:    userInfo.nom    || '',
      email,
    }
  }

  // Sinon on découpe userInfo.name (ex: "Ahmed Ben Ali")
  const parts = (userInfo.name || '').trim().split(/\s+/)
  const prenom = parts[0] || ''
  const nom    = parts.slice(1).join(' ') || ''

  return { prenom, nom, email }
}

export default function Step3({ onPrevious }) {
  const dispatch = useDispatch()
  const router   = useRouter()

  const inscriptionData = useSelector((s) => s.inscription?.inscriptionData) || {}
  const userInfo        = useSelector((s) => s.userSignin?.userInfo)         || null
  const { niveaux = [] }= useSelector((s) => s.niveauList || {})

  /* Données identité extraites du compte connecté — immuables */
  const identity = useMemo(() => parseUserInfo(userInfo), [userInfo])

  const [form, setForm] = useState({
    pays:               inscriptionData.pays               || 'TN',
    ageEleve:           inscriptionData.ageEleve           || '',
    parentNom:          inscriptionData.parentNom          || '',
    parentEmail:        inscriptionData.parentEmail        || '',
    consentementParent: inscriptionData.consentementParent || false,
    tel:               inscriptionData.tel               || '',
    sourceDecouverte:  inscriptionData.sourceDecouverte  || '',
    newsletterConsent: inscriptionData.newsletterConsent || false,
  })

  const [categorie, setCategorie] = useState(null)
  const [systeme,   setSysteme]   = useState(null)
  const [niveauId,  setNiveauId]  = useState('')
  const [message,   setMessage]   = useState(null)
  const [loading,   setLoading]   = useState(false)

  /* Diagnostic ScopeArk : lu côté navigateur uniquement (sessionStorage) */
  const [diag, setDiag] = useState(null)
  const [partageDiagnostic, setPartageDiagnostic] = useState(false)
  useEffect(() => {
    const d = lireDiagnosticLocal()
    setDiag(d)
    // Présélectionne le pays choisi sur ScopeArk (Standard = code interne TN)
    const paysScopeArk = { standard: 'TN', canada: 'CA', france: 'FR' }[d?.country]
    if (paysScopeArk) setForm((f) => ({ ...f, pays: paysScopeArk }))
  }, [])

  useEffect(() => { dispatch(listNiveaux()) }, [dispatch])

  const niveauxFiltres = niveaux.filter((n) => {
    if (!categorie) return false
    if (n.categorie !== categorie) return false
    if (categorie === 'universite') return true
    return n.systeme === systeme
  })

  const niveauChoisi = niveaux.find((n) => n._id === niveauId)

  /* Parent / tuteur légal obligatoire pour tous les pays (Standard, Canada, France) */
  const exigeParent = true
  const systemesDispo = SYSTEMES_PAR_PAYS[form.pays] || SYSTEMES

  /* Changer de pays remet à zéro le choix de niveau (les systèmes diffèrent) */
  const handlePays = (key) => {
    setForm({ ...form, pays: key })
    setCategorie(null)
    setSysteme(null)
    setNiveauId('')
    setMessage(null)
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const handleCategorie = (cat) => {
    setCategorie(cat)
    setSysteme(
      cat === 'universite'
        ? 'universite'
        : systemesDispo.length === 1 ? systemesDispo[0].key : null
    )
    setNiveauId('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!niveauId) return setMessage('❌ Veuillez sélectionner votre niveau scolaire.')

    if (exigeParent) {
      const age = Number(form.ageEleve)
      if (!age || age < 5 || age > 25) return setMessage("❌ Veuillez indiquer l'âge de l'élève.")
      if (!form.parentNom.trim()) return setMessage("❌ Le nom du parent est requis.")
      if (!/^\S+@\S+\.\S+$/.test(form.parentEmail.trim())) return setMessage("❌ L'email du parent n'est pas valide.")
      if (!form.consentementParent) return setMessage('❌ Le consentement du parent est requis pour continuer.')
    }

    /* On fusionne identity (depuis le compte) + form (saisie) */
    const finalData = {
      ...inscriptionData,
      ...identity,
      ...form,
      niveauId,
      ...(diag && partageDiagnostic
        ? { diagnosticToken: diag.token, partageDiagnostic: true }
        : {}),
    }

    dispatch(setInscriptionData({ ...identity, ...form, niveauId }))
    setLoading(true)
    setMessage(null)

    try {
      await dispatch(submitInscription(finalData))
      await dispatch(completeInscription({
        nom:               identity.nom,
        prenom:            identity.prenom,
        email:             identity.email,
        tel:               form.tel,
        niveauId,
        sourceDecouverte:  form.sourceDecouverte,
        newsletterConsent: form.newsletterConsent,
        pays:               form.pays,
        ageEleve:           form.ageEleve ? Number(form.ageEleve) : undefined,
        parentNom:          form.parentNom.trim()   || undefined,
        parentEmail:        form.parentEmail.trim() || undefined,
        consentementParent: form.consentementParent,
      }))
      effacerDiagnosticLocal()
      router.push('/inscription/suivi')
    } catch {
      setMessage('❌ Une erreur est survenue lors de la soumission.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-base font-semibold" style={{ color: 'var(--brand-white)' }}>
        Informations personnelles
      </h2>

      {/* Bannière info — données verrouillées */}
      <div
        className="flex items-start gap-3 rounded-lg px-4 py-3 text-sm border"
        style={{
          background:   'rgba(74,144,226,0.08)',
          borderColor:  'rgba(74,144,226,0.25)',
          color:        'rgba(168,200,230,0.8)',
        }}
      >
        <span style={{ fontSize: '1rem', flexShrink: 0 }}>🔒</span>
        <span>
          Ces informations sont récupérées depuis votre compte.
          Pour les modifier, rendez-vous dans vos{' '}
          <strong style={{ color: 'var(--brand-cyan)' }}>paramètres de profil</strong>.
        </span>
      </div>

      {/* Prénom — verrouillé */}
      <div>
        <label className={labelClass} style={{ color: 'var(--text-secondary)' }}>Prénom</label>
        <div className="relative">
          <input
            type="text"
            value={identity.prenom}
            readOnly
            tabIndex={-1}
            className={readonlyClass}
            style={{
              background:   'rgba(255,255,255,0.03)',
              border:       '1px solid rgba(255,255,255,0.08)',
              color:        'var(--brand-white)',
              paddingRight: '2.5rem',
            }}
          />
          <span style={{
            position: 'absolute', right: '12px', top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '0.8rem',
            color: 'rgba(168,200,230,0.4)',
          }}>🔒</span>
        </div>
      </div>

      {/* Nom — verrouillé */}
      <div>
        <label className={labelClass} style={{ color: 'var(--text-secondary)' }}>Nom</label>
        <div className="relative">
          <input
            type="text"
            value={identity.nom}
            readOnly
            tabIndex={-1}
            className={readonlyClass}
            style={{
              background:   'rgba(255,255,255,0.03)',
              border:       '1px solid rgba(255,255,255,0.08)',
              color:        'var(--brand-white)',
              paddingRight: '2.5rem',
            }}
          />
          <span style={{
            position: 'absolute', right: '12px', top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '0.8rem',
            color: 'rgba(168,200,230,0.4)',
          }}>🔒</span>
        </div>
      </div>

      {/* Email — verrouillé */}
      <div>
        <label className={labelClass} style={{ color: 'var(--text-secondary)' }}>Email</label>
        <div className="relative">
          <input
            type="email"
            value={identity.email}
            readOnly
            tabIndex={-1}
            className={readonlyClass}
            style={{
              background:   'rgba(255,255,255,0.03)',
              border:       '1px solid rgba(255,255,255,0.08)',
              color:        'var(--brand-white)',
              paddingRight: '2.5rem',
            }}
          />
          <span style={{
            position: 'absolute', right: '12px', top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '0.8rem',
            color: 'rgba(168,200,230,0.4)',
          }}>🔒</span>
        </div>
      </div>

      {/* Diagnostic ScopeArk — partage explicite, décoché par défaut */}
      {diag && (
        <div className="space-y-3 rounded-lg p-4 border"
          style={{ background: 'rgba(0,255,209,0.06)', borderColor: 'rgba(0,255,209,0.25)' }}>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            📊 <strong style={{ color: 'var(--brand-white)' }}>Diagnostic ScopeArk détecté</strong>
            {diag.level ? ` : ${diag.level}` : ''}{typeof diag.pct === 'number' ? ` · ${diag.pct} %` : ''}
          </p>
          <label className="flex items-start gap-3 text-sm cursor-pointer" style={{ color: 'var(--text-secondary)' }}>
            <input type="checkbox" checked={partageDiagnostic}
              onChange={(e) => setPartageDiagnostic(e.target.checked)}
              style={{ accentColor: 'var(--brand-cyan)' }} className="w-4 h-4 mt-0.5" />
            <span>
              J'autorise Codalog à conserver le résumé de ce diagnostic (niveau, résultats par domaine,
              plan de travail) pour préparer les cours. Sans cette case, rien n'est enregistré.
            </span>
          </label>
        </div>
      )}

      {/* Pays — détermine la devise et le mode de paiement */}
      <div>
        <label className={labelClass} style={{ color: 'var(--text-secondary)' }}>Pays de résidence *</label>
        <div className="grid grid-cols-3 gap-2">
          {PAYS.map((p) => (
            <button key={p.key} type="button" onClick={() => handlePays(p.key)}
              className="flex flex-col items-center gap-1 py-3 rounded-xl border-2 text-xs font-semibold transition"
              style={selBtn(form.pays === p.key)}
            >
              <span className="text-xl">{p.flag}</span>
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Parent / tuteur légal — tous les pays */}
      {exigeParent && (
        <div className="space-y-4 rounded-lg p-4 border"
          style={{ background: 'rgba(255,215,0,0.05)', borderColor: 'rgba(255,215,0,0.25)' }}>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Les cours sont destinés à des élèves mineurs : <strong style={{ color: 'var(--brand-white)' }}>un parent
            ou tuteur légal</strong> doit consentir à l'inscription et recevra les factures.
          </p>
          <div>
            <label className={labelClass} style={{ color: 'var(--text-secondary)' }}>Âge de l'élève *</label>
            <input type="number" name="ageEleve" min="5" max="25" value={form.ageEleve}
              onChange={handleChange} className={inputClass} placeholder="Ex. : 14" />
          </div>
          <div>
            <label className={labelClass} style={{ color: 'var(--text-secondary)' }}>Nom du parent / tuteur *</label>
            <input type="text" name="parentNom" value={form.parentNom}
              onChange={handleChange} className={inputClass} placeholder="Prénom Nom" />
          </div>
          <div>
            <label className={labelClass} style={{ color: 'var(--text-secondary)' }}>Email du parent (facturation) *</label>
            <input type="email" name="parentEmail" value={form.parentEmail}
              onChange={handleChange} className={inputClass} placeholder="parent@exemple.com" />
          </div>
          <label className="flex items-start gap-3 text-sm cursor-pointer" style={{ color: 'var(--text-secondary)' }}>
            <input type="checkbox" name="consentementParent" checked={form.consentementParent}
              onChange={handleChange} style={{ accentColor: 'var(--brand-cyan)' }} className="w-4 h-4 mt-0.5" />
            <span>
              Je suis le parent ou tuteur légal de l'élève et j'autorise son inscription, ainsi que la
              collecte des informations nécessaires aux cours et à la facturation. *
            </span>
          </label>
        </div>
      )}

      {/* Téléphone — éditable */}
      <div>
        <label className={labelClass} style={{ color: 'var(--text-secondary)' }}>Téléphone ({TEL_PAR_PAYS[form.pays] || '+216'})</label>
        <input
          type="tel"
          name="tel"
          placeholder={`${TEL_PAR_PAYS[form.pays] || '+216'} ...`}
          value={form.tel}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      {/* ── Niveau scolaire en 3 étapes ── */}
      <div>
        <label className={labelClass} style={{ color: 'var(--text-secondary)' }}>Niveau scolaire *</label>

        {/* Étape 1 — Catégorie */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          {CATEGORIES.map((cat) => (
            <button key={cat.key} type="button" onClick={() => handleCategorie(cat.key)}
              className="flex flex-col items-center gap-1 py-3 rounded-xl border-2 text-xs font-semibold transition"
              style={selBtn(categorie === cat.key)}
            >
              <span className="text-xl">{cat.flag}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Étape 2 — Système tunisien ou français */}
        {categorie && categorie !== 'universite' && (
          <div className="grid grid-cols-2 gap-2 mb-3">
            {systemesDispo.map((sys) => (
              <button key={sys.key} type="button"
                onClick={() => { setSysteme(sys.key); setNiveauId('') }}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 text-sm font-medium transition"
                style={selBtn(systeme === sys.key)}
              >
                <span className="text-lg">{sys.flag}</span>
                {sys.label}
              </button>
            ))}
          </div>
        )}

        {/* Étape 3 — Années ou filières */}
        {niveauxFiltres.length > 0 && (
          <div className="grid grid-cols-2 gap-2">
            {niveauxFiltres.map((n) => (
              <button key={n._id} type="button" onClick={() => setNiveauId(n._id)}
                className="py-2.5 px-3 rounded-xl border-2 text-sm font-medium text-left transition"
                style={selBtn(niveauId === n._id)}
              >
                {n.nom}
              </button>
            ))}
          </div>
        )}

        {/* Résumé niveau choisi */}
        {niveauChoisi && (
          <div className="mt-3 flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm border"
            style={{ background: 'rgba(0,255,209,0.08)', borderColor: 'rgba(0,255,209,0.3)', color: 'var(--brand-cyan)' }}>
            ✅ Niveau sélectionné : <strong>{niveauChoisi.nom}</strong>
          </div>
        )}
      </div>

      {/* Source découverte */}
      <div>
        <label className={labelClass} style={{ color: 'var(--text-secondary)' }}>
          Comment nous avez-vous connu ?
        </label>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {['Google', 'Facebook', 'Youtube', 'LinkedIn', 'Newsletter', 'Recommandation'].map((source) => (
            <label key={source} className="flex items-center gap-2 text-sm cursor-pointer"
              style={{ color: 'var(--text-secondary)' }}>
              <input type="radio" name="sourceDecouverte" value={source}
                checked={form.sourceDecouverte === source} onChange={handleChange}
                style={{ accentColor: 'var(--brand-cyan)' }} className="w-4 h-4" />
              <span>{source}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <label className="flex items-center gap-3 text-sm cursor-pointer" style={{ color: 'var(--text-secondary)' }}>
        <input type="checkbox" name="newsletterConsent" checked={form.newsletterConsent}
          onChange={handleChange} style={{ accentColor: 'var(--brand-cyan)' }} className="w-4 h-4" />
        <span>Je souhaite recevoir la newsletter</span>
      </label>

      {/* Actions */}
      <div className="flex justify-between pt-4">
        <button type="button" onClick={onPrevious}
          className="px-5 py-3 rounded-lg transition text-sm font-medium"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', color: 'var(--text-secondary)' }}>
          ← Précédent
        </button>
        <button type="submit" disabled={loading}
          className="font-semibold px-6 py-3 rounded-lg transition text-sm disabled:opacity-60"
          style={{ background: 'linear-gradient(90deg, #FFD700, #FF8C00)', color: '#1a1400' }}>
          {loading ? <Loader /> : 'Soumettre →'}
        </button>
      </div>

      {message && (
        <p className="text-sm pt-1" style={{ color: '#FF8A8A' }}>{message}</p>
      )}
    </form>
  )
}
