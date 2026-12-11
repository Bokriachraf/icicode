'use client'

import { useCallback, useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import Axios from 'axios'

const SSO = process.env.NEXT_PUBLIC_SSO_URL

const ONGLETS = [
  { key: 'pending',  label: 'En attente' },
  { key: 'approved', label: 'Approuvés' },
  { key: 'rejected', label: 'Refusés' },
]

export default function AdminProfesseursPage() {
  const { userInfo } = useSelector((state) => state.userSignin || {})
  const [statut, setStatut] = useState('pending')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [msg, setMsg] = useState(null)
  const [enCours, setEnCours] = useState(null) // id de la demande en cours de traitement

  const charger = useCallback(async () => {
    if (!userInfo?.token) return
    setLoading(true)
    try {
      const { data } = await Axios.get(`${SSO}/api/auth/prof-requests?status=${statut}`, {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      })
      setItems(data)
    } catch (e) {
      setMsg('❌ Impossible de charger les demandes.')
    }
    setLoading(false)
  }, [statut, userInfo?.token])

  useEffect(() => { charger() }, [charger])

  const decider = async (id, decision) => {
    setEnCours(id)
    setMsg(null)
    try {
      await Axios.put(
        `${SSO}/api/auth/prof-requests/${id}`,
        { decision },
        { headers: { Authorization: `Bearer ${userInfo.token}` } }
      )
      setMsg(decision === 'approve' ? '✅ Professeur approuvé.' : '✅ Demande refusée.')
      await charger()
    } catch (e) {
      setMsg('❌ Erreur lors de la décision.')
    }
    setEnCours(null)
  }

  return (
    <div className="p-6 max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Professeurs (ScopeArk)</h1>
      <p className="text-sm text-gray-500 mb-6">
        Validez les comptes des professeurs qui demandent l'accès à ScopeArk pour créer des salles
        et suivre des élèves. Un professeur approuvé reçoit le rôle « formateur ».
      </p>

      <div className="flex gap-2 mb-5">
        {ONGLETS.map((o) => (
          <button
            key={o.key}
            onClick={() => setStatut(o.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium border ${
              statut === o.key
                ? 'bg-gray-800 text-white border-gray-800'
                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>

      {msg && <p className="text-sm mb-4">{msg}</p>}

      {loading ? (
        <p className="text-gray-400 text-sm">Chargement…</p>
      ) : items.length === 0 ? (
        <p className="text-gray-400 text-sm">Aucune demande dans cette catégorie.</p>
      ) : (
        <div className="space-y-3">
          {items.map((u) => (
            <div
              key={u._id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-wrap items-center justify-between gap-4"
            >
              <div>
                <p className="font-semibold text-gray-800">{u.name}</p>
                <p className="text-sm text-gray-500">{u.email}</p>
                <p className="text-xs text-gray-400 mt-1">
                  Demande du{' '}
                  {u.profRequest?.requestedAt
                    ? new Date(u.profRequest.requestedAt).toLocaleDateString('fr-FR')
                    : '—'}
                  {u.profRequest?.decidedBy ? ` · décidée par ${u.profRequest.decidedBy}` : ''}
                </p>
              </div>

              <div className="flex gap-2">
                {statut !== 'approved' && (
                  <button
                    disabled={enCours === u._id}
                    onClick={() => decider(u._id, 'approve')}
                    className="px-4 py-2 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700 disabled:opacity-50"
                  >
                    Approuver
                  </button>
                )}
                {statut === 'pending' && (
                  <button
                    disabled={enCours === u._id}
                    onClick={() => decider(u._id, 'reject')}
                    className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-red-600 border border-red-200 hover:bg-red-50 disabled:opacity-50"
                  >
                    Refuser
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
