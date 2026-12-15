'use client'

import { useCallback, useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import Axios from 'axios'
import { Loader2, Phone, MessageCircle, Trash2, Save } from 'lucide-react'

const API = process.env.NEXT_PUBLIC_API_URL

const STATUTS = ['Nouvelle', 'Contactée', 'Planifiée', 'Réalisée', 'Sans réponse', 'Annulée']

const COULEURS = {
  'Nouvelle': 'bg-yellow-100 text-yellow-800',
  'Contactée': 'bg-blue-100 text-blue-800',
  'Planifiée': 'bg-indigo-100 text-indigo-800',
  'Réalisée': 'bg-green-100 text-green-800',
  'Sans réponse': 'bg-gray-200 text-gray-700',
  'Annulée': 'bg-red-100 text-red-700',
}

const CRENEAUX = { matin: 'matin', 'apres-midi': 'après-midi', soir: 'soir' }
const PAYS = { TN: '🇹🇳 Tunisie', CA: '🇨🇦 Canada', FR: '🇫🇷 France' }

const jour = (d) =>
  d ? new Date(d).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : ''

// Valeur pour <input type="datetime-local"> (heure locale du navigateur)
const versInputLocal = (d) => {
  if (!d) return ''
  const x = new Date(d)
  const p = (n) => String(n).padStart(2, '0')
  return `${x.getFullYear()}-${p(x.getMonth() + 1)}-${p(x.getDate())}T${p(x.getHours())}:${p(x.getMinutes())}`
}

// wa.me veut des chiffres seulement, avec l'indicatif
const lienWhatsApp = (tel) => `https://wa.me/${String(tel).replace(/\D/g, '')}`

function Carte({ d, nouvelle, token, onChange, onDelete }) {
  const [status, setStatus] = useState(d.status)
  const [commentaire, setCommentaire] = useState(d.commentaireAdmin || '')
  const [dateDiag, setDateDiag] = useState(versInputLocal(d.dateDiagnostic))
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState(null)

  const modifie =
    status !== d.status ||
    commentaire !== (d.commentaireAdmin || '') ||
    dateDiag !== versInputLocal(d.dateDiagnostic)

  const enregistrer = async () => {
    setSaving(true)
    setMsg(null)
    try {
      const { data } = await Axios.put(
        `${API}/api/demandes-diagnostic/${d._id}/status`,
        {
          status,
          commentaireAdmin: commentaire,
          dateDiagnostic: dateDiag ? new Date(dateDiag).toISOString() : null,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      onChange(data)
      setMsg('✅ Enregistré')
    } catch (e) {
      setMsg('❌ Erreur lors de l\'enregistrement')
    }
    setSaving(false)
  }

  return (
    <div className="bg-white rounded-lg shadow p-4 border-l-4 border-yellow-400">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            {d.prenom}
            {d.nom ? ` ${d.nom}` : ''}
            {nouvelle && (
              <span className="ml-2 text-xs bg-red-500 text-white rounded-full px-2 py-0.5 align-middle">Nouveau</span>
            )}
          </h2>
          <p className="text-sm text-gray-500">
            {PAYS[d.pays] || 'Pays non précisé'}
            {d.ageEleve ? ` · ${d.ageEleve} ans` : ''}
            {d.niveauSouhaite ? ` · ${d.niveauSouhaite}` : ''}
          </p>
        </div>
        <span className={`text-xs font-medium rounded-full px-3 py-1 ${COULEURS[d.status] || ''}`}>{d.status}</span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        <span className="font-mono text-gray-800">{d.tel}</span>
        {d.numeroDuParent && <span className="text-xs bg-gray-100 text-gray-600 rounded px-2 py-0.5">numéro du parent</span>}
        <a
          href={lienWhatsApp(d.tel)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-600 text-white hover:bg-green-700"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </a>
        <a
          href={`tel:${d.tel}`}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gray-700 text-white hover:bg-gray-800"
        >
          <Phone className="w-4 h-4" /> Appeler
        </a>
        <span className="text-xs text-gray-500">
          préfère : {d.canalPrefere === 'appel' ? 'appel' : 'WhatsApp'}
        </span>
      </div>

      <p className="mt-3 text-sm text-gray-700">
        <strong>Souhaite :</strong> {jour(d.dateSouhaitee)} ({CRENEAUX[d.creneau] || d.creneau})
      </p>
      {d.commentaire && (
        <p className="mt-1 text-sm text-gray-600 italic">« {d.commentaire} »</p>
      )}
      <p className="mt-1 text-xs text-gray-400">
        Reçue le {new Date(d.createdAt).toLocaleString('fr-FR')}
      </p>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <label className="text-sm text-gray-600">
          Statut
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="mt-1 w-full border rounded-lg px-3 py-2 bg-white"
          >
            {STATUTS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="text-sm text-gray-600">
          Date réelle du diagnostic
          <input
            type="datetime-local"
            value={dateDiag}
            onChange={(e) => setDateDiag(e.target.value)}
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
        </label>
        <label className="text-sm text-gray-600 md:col-span-1">
          Note interne
          <input
            type="text"
            value={commentaire}
            maxLength={1000}
            onChange={(e) => setCommentaire(e.target.value)}
            className="mt-1 w-full border rounded-lg px-3 py-2"
            placeholder="Ex. rappeler demain 18h"
          />
        </label>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button
          onClick={enregistrer}
          disabled={!modifie || saving}
          className="inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm disabled:opacity-40"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Enregistrer
        </button>
        <button
          onClick={() => onDelete(d)}
          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50"
        >
          <Trash2 className="w-4 h-4" /> Supprimer
        </button>
        {msg && <span className="text-sm">{msg}</span>}
      </div>
    </div>
  )
}

export default function AdminDemandesDiagnosticPage() {
  const { userInfo } = useSelector((state) => state.userSignin || {})
  const token = userInfo?.token

  const [filtre, setFiltre] = useState('') // '' = toutes
  const [items, setItems] = useState([])
  const [nouvelles, setNouvelles] = useState(new Set()) // ids non vues au moment du chargement
  const [loading, setLoading] = useState(true)
  const [erreur, setErreur] = useState(null)

  const charger = useCallback(async () => {
    if (!token) return
    setLoading(true)
    setErreur(null)
    try {
      const { data } = await Axios.get(
        `${API}/api/demandes-diagnostic/admin${filtre ? `?status=${encodeURIComponent(filtre)}` : ''}`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setItems(data)
      setNouvelles(new Set(data.filter((x) => !x.vu).map((x) => x._id)))
      // Marque comme vues : le badge de la barre latérale retombe à 0
      if (data.some((x) => !x.vu)) {
        Axios.put(`${API}/api/demandes-diagnostic/admin/marque-comme-vu`, {}, {
          headers: { Authorization: `Bearer ${token}` },
        }).then(() => window.dispatchEvent(new Event('demandes-diagnostic:vues'))).catch(() => {})
      }
    } catch (e) {
      setErreur('Impossible de charger les demandes.')
    }
    setLoading(false)
  }, [token, filtre])

  useEffect(() => { charger() }, [charger])

  const remplacer = (maj) => setItems((liste) => liste.map((x) => (x._id === maj._id ? maj : x)))

  const supprimer = async (d) => {
    if (!window.confirm(`Supprimer la demande de ${d.prenom} ?`)) return
    try {
      await Axios.delete(`${API}/api/demandes-diagnostic/${d._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setItems((liste) => liste.filter((x) => x._id !== d._id))
    } catch (e) {
      setErreur('Suppression impossible.')
    }
  }

  return (
    <div className="p-6 max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Demandes de diagnostic</h1>
      <p className="text-sm text-gray-500 mb-6">
        Demandes déposées depuis ScopeArk par des élèves ou des parents. Contactez la personne,
        fixez la date réelle du diagnostic, puis mettez le statut à jour. La date saisie par
        l'élève n'est qu'une préférence.
      </p>

      <div className="flex flex-wrap gap-2 mb-5">
        {['', ...STATUTS].map((s) => (
          <button
            key={s || 'toutes'}
            onClick={() => setFiltre(s)}
            className={`px-4 py-2 rounded-lg text-sm font-medium border ${
              filtre === s ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300'
            }`}
          >
            {s || 'Toutes'}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center text-gray-600">
          <Loader2 className="animate-spin mr-2" /> Chargement...
        </div>
      ) : erreur ? (
        <div className="text-red-600 font-semibold">{erreur}</div>
      ) : items.length === 0 ? (
        <p className="text-gray-500">Aucune demande{filtre ? ` « ${filtre} »` : ''}.</p>
      ) : (
        <div className="grid gap-4">
          {items.map((d) => (
            <Carte
              key={d._id}
              d={d}
              nouvelle={nouvelles.has(d._id)}
              token={token}
              onChange={remplacer}
              onDelete={supprimer}
            />
          ))}
        </div>
      )}
    </div>
  )
}
