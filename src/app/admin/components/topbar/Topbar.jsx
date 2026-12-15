'use client'
import React, { useCallback, useEffect, useState } from 'react'
import './topbar.css'
import { NotificationsNone, Language, Settings } from '@mui/icons-material'
import Image from 'next/image'
import Link from 'next/link'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { listAllInscription } from '../../../../redux/actions/inscriptionActions' // ajuste le chemin si besoin

function Topbar() {
  const dispatch = useDispatch()
const [recentCount, setRecentCount] = useState(0)
  // 📦 Récupère tous les inscription pour l'admin
  const inscriptionAdminList = useSelector((state) => state.inscriptionAdminList)
  const { loading, error, inscription = [] } = inscriptionAdminList || {}
  const { userInfo } = useSelector((state) => state.userSignin || {})

  // 🔔 Demandes de diagnostic (ScopeArk) non vues + menu de la cloche
  const [nouvellesDemandes, setNouvellesDemandes] = useState(0)
  const [menuOuvert, setMenuOuvert] = useState(false)

  // 🔄 Charger les inscription à chaque affichage
  useEffect(() => {
    dispatch(listAllInscription())
  }, [dispatch])
  useEffect(() => {
  if (inscription && inscription.length > 0) {
    const nonVus = inscription.filter((d) => d.vu === false).length
    setRecentCount(nonVus)
  }
}, [inscription])

  const chargerDemandes = useCallback(() => {
    if (!userInfo?.token || !userInfo?.isAdmin || userInfo?.role === 'prof') return
    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}/api/demandes-diagnostic/admin/non-vues`, {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      })
      .then(({ data }) => setNouvellesDemandes(data.count || 0))
      .catch(() => {})
  }, [userInfo?.token, userInfo?.isAdmin, userInfo?.role])

  // Vérifie les nouvelles demandes au chargement puis toutes les minutes ;
  // la page « Demandes de diagnostic » signale quand elles ont été vues.
  useEffect(() => {
    chargerDemandes()
    const id = setInterval(chargerDemandes, 60000)
    const surVues = () => setNouvellesDemandes(0)
    window.addEventListener('demandes-diagnostic:vues', surVues)
    return () => {
      clearInterval(id)
      window.removeEventListener('demandes-diagnostic:vues', surVues)
    }
  }, [chargerDemandes])

  // 🟡 Compter les inscription non vus
  const nonVusCount = inscription.filter((d) => d.vu === false).length
  const totalCount = nonVusCount + nouvellesDemandes

  const ligneMenu = {
    display: 'flex',
    justifyContent: 'space-between',
    gap: 16,
    padding: '8px 10px',
    borderRadius: 6,
    color: '#1f2937',
    fontSize: 14,
    textDecoration: 'none',
  }

  return (
    <div className="bg-black/60 topbar">
      <div className="topbarWrapper">
        <div className="topRight">
          <div
            className="topbarIconsContainer"
            style={{ position: 'relative', cursor: 'pointer' }}
            onClick={() => setMenuOuvert((o) => !o)}
            title="Notifications"
          >
            <NotificationsNone />
            {totalCount > 0 && (
              <span className="topIconBadge">{totalCount}</span>
            )}
            {menuOuvert && (
              <div
                onClick={(e) => e.stopPropagation()}
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: 8,
                  minWidth: 260,
                  background: '#fff',
                  borderRadius: 10,
                  boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
                  padding: 6,
                  zIndex: 1000,
                }}
              >
                <Link href="/admin/demandes-diagnostic" style={ligneMenu} onClick={() => setMenuOuvert(false)}>
                  <span>Demandes de diagnostic</span>
                  <strong style={{ color: nouvellesDemandes > 0 ? '#dc2626' : '#6b7280' }}>
                    {nouvellesDemandes} nouvelle{nouvellesDemandes > 1 ? 's' : ''}
                  </strong>
                </Link>
                <Link href="/admin/inscription" style={ligneMenu} onClick={() => setMenuOuvert(false)}>
                  <span>Inscriptions</span>
                  <strong style={{ color: nonVusCount > 0 ? '#dc2626' : '#6b7280' }}>
                    {nonVusCount} nouvelle{nonVusCount > 1 ? 's' : ''}
                  </strong>
                </Link>
              </div>
            )}
          </div>
          <div className="topbarIconsContainer">
            <Language />
           
          </div>
          <div className="topbarIconsContainer">
            <Settings />
          </div>
          <div className="topAvatar">
            <Image
              src="/ia.jpg"
              alt="Avatar"
              width={40}
              height={40}
              className="rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Topbar


