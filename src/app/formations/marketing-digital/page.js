'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'

const PROGRAMME = [
  {
    niveau: '📱 Fondations Marketing',
    points: [
      'Stratégie de contenu et définition du persona client',
      'Bases du SEO — référencement naturel',
      'Gestion des réseaux sociaux (Instagram, TikTok, Facebook)',
      'Rédaction publicitaire (copywriting)',
    ],
  },
  {
    niveau: '📊 Publicité & Data',
    points: [
      'Campagnes Google Ads et Meta Ads',
      'Google Analytics — lire et interpréter la data',
      'A/B testing — comparer et optimiser',
      'Construire un funnel de conversion efficace',
    ],
  },
  {
    niveau: '🚀 Growth & Automation',
    points: [
      'Email marketing — séquences automatisées',
      'Outils d\'automatisation marketing',
      'Stratégie de croissance (growth hacking)',
      'Reporting et présentation de résultats',
    ],
  },
]

const COMPETENCES = [
  'Définir une stratégie de contenu et un persona client',
  'Optimiser un contenu pour le référencement naturel (SEO)',
  'Créer et gérer une campagne publicitaire (Google/Meta Ads)',
  'Analyser des données avec Google Analytics',
  'Construire un funnel de conversion efficace',
  'Automatiser une campagne d\'email marketing',
]

const FAQ = [
  {
    q: 'Faut-il savoir coder pour le marketing digital ?',
    r: 'Non. Quelques notions HTML/CSS aident pour le SEO, mais l\'essentiel du programme repose sur la stratégie, la data et les plateformes publicitaires — pas la programmation.',
  },
  {
    q: 'On travaille sur de vraies plateformes ?',
    r: 'Oui — Google Ads, Meta Business Suite, Google Analytics et des outils d\'email marketing, exactement ceux utilisés par les entreprises.',
  },
  {
    q: 'Quelle différence avec juste "poster sur Instagram" ?',
    r: 'Ici, tu apprends la stratégie data-driven derrière chaque action : pourquoi ce contenu, pour quel persona, avec quel budget, et comment mesurer si ça marche.',
  },
  {
    q: 'Peut-on lancer une vraie campagne à la fin ?',
    r: 'Oui. Le projet final consiste à concevoir une campagne complète — ciblage, budget, créas — et à en analyser les résultats réels.',
  },
]

// ── Visualisation : funnel de conversion ──────────────────────────────────────
function FunnelConversion() {
  const etapes = [
    { label: 'Awareness', w: 260, color: 'rgba(0,255,209,0.18)', border: 'rgba(0,255,209,0.5)' },
    { label: 'Intérêt',   w: 200, color: 'rgba(0,170,255,0.15)', border: 'rgba(0,170,255,0.45)' },
    { label: 'Décision',  w: 140, color: 'rgba(255,215,0,0.15)', border: 'rgba(255,215,0,0.45)' },
    { label: 'Action',    w: 80,  color: 'rgba(255,90,90,0.18)', border: 'rgba(255,90,90,0.5)' },
  ]
  const W = 300, rowH = 46
  return (
    <svg viewBox={`0 0 ${W} ${rowH * etapes.length + 10}`} className="w-full h-auto">
      {etapes.map((e, i) => {
        const x = (W - e.w) / 2
        const y = i * rowH + 8
        return (
          <g key={e.label}>
            <rect x={x} y={y} width={e.w} height={rowH - 8} rx="6" fill={e.color} stroke={e.border} strokeWidth="1.5" />
            <text x={W / 2} y={y + (rowH - 8) / 2 + 4} fontSize="11" fill="rgba(255,255,255,0.85)" textAnchor="middle">{e.label}</text>
          </g>
        )
      })}
    </svg>
  )
}

// ── Visualisation : comparaison A/B test ──────────────────────────────────────
function ABTest() {
  const data = [
    { label: 'Variante A', taux: 2.4, color: 'rgba(0,170,255,0.5)' },
    { label: 'Variante B', taux: 4.1, color: 'rgba(0,255,209,0.5)' },
  ]
  const max = 5
  return (
    <svg viewBox="0 0 320 160" className="w-full h-auto">
      {data.map((d, i) => {
        const h = (d.taux / max) * 100
        const x = 60 + i * 130
        return (
          <g key={d.label}>
            <rect x={x} y={120 - h} width="70" height={h} rx="6" fill={d.color} stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <text x={x + 35} y={120 - h - 8} fontSize="11" fill="rgba(255,255,255,0.85)" textAnchor="middle" fontWeight="bold">{d.taux}%</text>
            <text x={x + 35} y="138" fontSize="9" fill="rgba(255,255,255,0.6)" textAnchor="middle">{d.label}</text>
          </g>
        )
      })}
      <line x1="30" y1="120" x2="290" y2="120" stroke="rgba(168,200,230,0.4)" />
      <text x="30" y="15" fontSize="9" fill="rgba(255,255,255,0.4)">Taux de conversion</text>
    </svg>
  )
}

const CodeBlock = ({ children }) => (
  <pre className="rounded-xl p-4 overflow-x-auto text-xs leading-relaxed"
    style={{ background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.08)', color: '#D4EFFF', fontFamily: "'JetBrains Mono', monospace" }}>
    <code>{children}</code>
  </pre>
)

export default function FormationMarketingPage() {
  return (
    <div className="min-h-screen px-6 py-24">

      {/* Hero */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <span className="brand-badge brand-badge-gold mb-4 inline-block">📈 Formation complète</span>
        <h1 className="text-3xl md:text-5xl font-bold mb-4" style={{ color: 'var(--brand-white)' }}>
          Digital Marketing
        </h1>
        <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Apprends à attirer, convertir et fidéliser des clients en ligne — avec de la vraie
          stratégie data-driven, pas juste "poster du contenu".
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <Link href="/inscription">
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="brand-btn brand-btn-gold">
              S'inscrire à cette formation →
            </motion.button>
          </Link>
        </div>
      </div>

      {/* Lien avec le Computational Thinking */}
      <div className="max-w-4xl mx-auto mb-16">
        <div className="brand-card p-6 md:p-8">
          <span className="brand-badge brand-badge-gold mb-4 inline-block">🧠 Fondé sur le Computational Thinking</span>
          <h2 className="text-xl font-bold mb-3" style={{ color: 'var(--brand-white)' }}>
            Le marketing qui marche est un marketing qui calcule
          </h2>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
            Derriere une bonne campagne, il y a des statistiques, des probabilites et de la logique conditionnelle : segmenter une audience, comparer deux versions avec un A/B test, interpreter un taux de conversion. Le meme raisonnement qu on developpe en resolvant un probleme de maths, observer des donnees, formuler une hypothese, la verifier, est ce qui separe un marketeur efficace d un simple community manager.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: '📊', t: 'Statistiques', d: 'Taux de conversion, ROI, moyennes et tendances.' },
              { icon: '🎲', t: 'Probabilites', d: 'Predire le comportement d une audience ciblee.' },
              { icon: '🔀', t: 'Logique conditionnelle', d: 'Segmentation d audience et regles d automatisation.' },
            ].map((f) => (
              <div key={f.t} className="text-left">
                <div className="text-xl mb-1">{f.icon}</div>
                <p className="text-sm font-semibold" style={{ color: 'var(--brand-white)' }}>{f.t}</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pourquoi */}
      <div className="max-w-3xl mx-auto mb-20 text-center">
        <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--brand-white)' }}>
          Pourquoi le marketing digital ?
        </h2>
        <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Toute entreprise, tout entrepreneur a besoin d'être visible en ligne et de convertir
          cette visibilité en clients. C'est un métier stratégique et mesurable, où chaque décision
          s'appuie sur des données réelles — et où la demande de profils compétents explose.
        </p>
      </div>

      {/* Exemple 1 */}
      <div className="max-w-5xl mx-auto mb-16">
        <div className="text-center mb-8">
          <span className="brand-badge brand-badge-cyan mb-3 inline-block">🎯 Exemple concret — Funnel</span>
          <h2 className="text-2xl font-bold" style={{ color: 'var(--brand-white)' }}>
            Transformer un visiteur en client
          </h2>
        </div>
        <div className="brand-card p-6 md:p-8">
          <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--brand-white)' }}>Objectif :</strong> comprendre les 4 étapes
            par lesquelles passe chaque client avant d'acheter, et où optimiser en priorité.
          </p>
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Suivi UTM d'une campagne</p>
              <CodeBlock>{`https://tonsite.com/promo
  ?utm_source=facebook
  &utm_medium=cpc
  &utm_campaign=lancement_2026

// Dans Google Analytics :
// → Source de trafic identifiée
// → Conversion attribuée à la
//   bonne campagne`}</CodeBlock>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Le funnel de conversion</p>
              <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <FunnelConversion />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exemple 2 */}
      <div className="max-w-5xl mx-auto mb-20">
        <div className="text-center mb-8">
          <span className="brand-badge brand-badge-gold mb-3 inline-block">🧪 Exemple concret — A/B Testing</span>
          <h2 className="text-2xl font-bold" style={{ color: 'var(--brand-white)' }}>
            Prouver qu'une version convertit mieux
          </h2>
        </div>
        <div className="brand-card p-6 md:p-8">
          <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--brand-white)' }}>Objectif :</strong> tester deux versions
            d'une même publicité pour décider, avec des chiffres, laquelle garder.
          </p>
          <div className="grid md:grid-cols-2 gap-6 items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Résultats de campagne</p>
              <CodeBlock>{`Variante A : "Achetez maintenant"
  Impressions : 5 000
  Clics       : 120
  Conversions : 12  → 2.4%

Variante B : "Offre limitée -20%"
  Impressions : 5 000
  Clics       : 205
  Conversions : 21  → 4.1%

Conclusion : Variante B gagne ✅`}</CodeBlock>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Comparaison visuelle</p>
              <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <ABTest />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Aperçu chapitre */}
      <div className="max-w-4xl mx-auto mb-20 text-center">
        <h2 className="text-2xl font-bold mb-3" style={{ color: 'var(--brand-white)' }}>
          À quoi ressemble un chapitre ?
        </h2>
        <p className="text-sm mb-8" style={{ color: 'var(--text-secondary)' }}>
          Chaque chapitre suit la même structure éprouvée :
        </p>
        <div className="grid sm:grid-cols-3 gap-5">
          {[
            { n: '1', t: 'Cours théorique', d: 'Le concept expliqué avec exemples visuels et vidéo replay.' },
            { n: '2', t: 'Cas pratiques', d: 'Analyse de vraies campagnes et de leurs résultats.' },
            { n: '3', t: 'Mini-campagne', d: 'Tu construis et lances une campagne réelle avec budget.' },
          ].map((s) => (
            <div key={s.n} className="brand-card p-5 text-left">
              <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm mb-3"
                style={{ background: 'linear-gradient(135deg, #00FFD1, #00AAFF)', color: '#001830' }}>{s.n}</div>
              <h4 className="font-semibold mb-1" style={{ color: 'var(--brand-white)' }}>{s.t}</h4>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.d}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Programme */}
      <div className="max-w-5xl mx-auto mb-20">
        <h2 className="text-2xl font-bold text-center mb-10" style={{ color: 'var(--brand-white)' }}>
          Le programme complet
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {PROGRAMME.map((p) => (
            <div key={p.niveau} className="brand-card p-6">
              <h3 className="font-bold text-lg mb-4" style={{ color: 'var(--brand-white)' }}>{p.niveau}</h3>
              <ul className="flex flex-col gap-2">
                {p.points.map((pt) => (
                  <li key={pt} className="text-sm flex items-start gap-2" style={{ color: 'var(--text-secondary)' }}>
                    <span style={{ color: 'var(--brand-cyan)' }}>✓</span> {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Outils */}
      <div className="max-w-4xl mx-auto mb-20">
        <h2 className="text-2xl font-bold text-center mb-8" style={{ color: 'var(--brand-white)' }}>
          Les outils que tu vas maîtriser
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: '🔍', name: 'Google Ads' },
            { icon: '📘', name: 'Meta Ads' },
            { icon: '📊', name: 'Google Analytics' },
            { icon: '✉️', name: 'Email Marketing' },
            { icon: '🔎', name: 'SEO' },
            { icon: '🧪', name: 'A/B Testing' },
            { icon: '🎯', name: 'Ciblage & Personas' },
            { icon: '📈', name: 'Reporting' },
          ].map((t) => (
            <div key={t.name} className="brand-card p-4 text-center">
              <div className="text-2xl mb-2">{t.icon}</div>
              <p className="text-sm font-semibold" style={{ color: 'var(--brand-white)' }}>{t.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Compétences */}
      <div className="max-w-3xl mx-auto mb-20">
        <h2 className="text-2xl font-bold text-center mb-8" style={{ color: 'var(--brand-white)' }}>
          Ce que tu vas savoir faire
        </h2>
        <div className="brand-card p-6 flex flex-col gap-3">
          {COMPETENCES.map((c) => (
            <div key={c} className="flex items-start gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <span style={{ color: 'var(--brand-gold)' }}>★</span> {c}
            </div>
          ))}
        </div>
      </div>

      {/* Format */}
      <div className="max-w-4xl mx-auto mb-20 grid sm:grid-cols-3 gap-5 text-center">
        {[
          { icon: '🖥️', label: 'En ligne', text: 'Séances live hebdomadaires + replay disponible' },
          { icon: '📊', label: 'Vraies campagnes', text: 'Tu manipules de vraies plateformes publicitaires' },
          { icon: '👨‍🏫', label: 'Suivi personnalisé', text: 'Stratégie et résultats revus par le prof' },
        ].map((f) => (
          <div key={f.label} className="brand-card p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <h4 className="font-semibold mb-1" style={{ color: 'var(--brand-white)' }}>{f.label}</h4>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{f.text}</p>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto mb-20">
        <h2 className="text-2xl font-bold text-center mb-8" style={{ color: 'var(--brand-white)' }}>
          Questions fréquentes
        </h2>
        <div className="flex flex-col gap-4">
          {FAQ.map((item) => (
            <div key={item.q} className="brand-card p-5">
              <p className="font-semibold text-sm mb-1" style={{ color: 'var(--brand-white)' }}>{item.q}</p>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{item.r}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA final */}
      <div className="text-center">
        <Link href="/inscription">
          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="brand-btn brand-btn-gold text-base px-8 py-3">
            Commencer Digital Marketing →
          </motion.button>
        </Link>
        <p className="mt-4 text-sm">
          <Link href="/formations" style={{ color: 'var(--brand-cyan)' }}>← Voir toutes nos formations</Link>
        </p>
      </div>

    </div>
  )
}
