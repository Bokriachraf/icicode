'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'

const PROGRAMME = [
  {
    niveau: '🔐 Fondations Sécurité',
    points: [
      'Cryptographie de base — hachage, chiffrement',
      'OWASP Top 10 — les failles web les plus courantes',
      'Authentification et gestion sécurisée des mots de passe',
      'Notions réseau essentielles (HTTPS, tokens, sessions)',
    ],
  },
  {
    niveau: '⛓️ Blockchain & Smart Contracts',
    points: [
      'Structure d\'une blockchain — blocs, hachage, consensus',
      'Solidity — écrire un smart contract',
      'Déploiement sur un testnet Ethereum',
      'Wallets, transactions et gas',
    ],
  },
  {
    niveau: '🛡️ Sécurité avancée & Audit',
    points: [
      'Vulnérabilités courantes des smart contracts',
      'Audit basique de contrat (reentrancy, overflow)',
      'Tests de pénétration web — notions pratiques',
      'Bonnes pratiques de sécurité Web3',
    ],
  },
]

const COMPETENCES = [
  'Comprendre le fonctionnement d\'une blockchain (blocs, hachage, consensus)',
  'Écrire et déployer un smart contract simple en Solidity',
  'Identifier les failles de sécurité web courantes (OWASP Top 10)',
  'Sécuriser une application (authentification, chiffrement)',
  'Auditer un smart contract pour des vulnérabilités basiques',
  'Interagir avec une blockchain via un wallet et une API',
]

const FAQ = [
  {
    q: 'Faut-il être développeur avancé pour commencer ?',
    r: 'Des bases en programmation aident, mais le programme part des fondamentaux de la cryptographie et de la sécurité avant d\'aborder Solidity.',
  },
  {
    q: 'Quelle blockchain utilise-t-on pour apprendre ?',
    r: 'Ethereum, via un testnet gratuit (aucun vrai argent en jeu) — c\'est le standard le plus utilisé dans l\'industrie pour les smart contracts.',
  },
  {
    q: 'La sécurité, c\'est utile même sans faire de blockchain ?',
    r: 'Oui. Une partie du programme couvre la sécurité web en général (OWASP Top 10) — utile pour n\'importe quel développeur, blockchain ou non.',
  },
  {
    q: 'Peut-on auditer un vrai contrat à la fin ?',
    r: 'Oui. Le projet final consiste à analyser un smart contract fourni et à identifier ses vulnérabilités, comme un vrai audit de sécurité.',
  },
]

// ── Visualisation : chaîne de blocs ───────────────────────────────────────────
function ChaineBlocs() {
  const blocs = ['#1', '#2', '#3']
  const w = 90, gap = 40, h = 70
  return (
    <svg viewBox="0 0 340 140" className="w-full h-auto">
      {blocs.map((b, i) => {
        const x = 20 + i * (w + gap)
        return (
          <g key={b}>
            <rect x={x} y="30" width={w} height={h} rx="8" fill="rgba(0,255,209,0.1)" stroke="rgba(0,255,209,0.4)" strokeWidth="1.5" />
            <text x={x + w / 2} y="55" fontSize="12" fill="rgba(255,255,255,0.8)" textAnchor="middle" fontWeight="bold">Bloc {b}</text>
            <text x={x + w / 2} y="75" fontSize="8" fill="var(--brand-gold)" textAnchor="middle" fontFamily="monospace">hash: 0x4f2...</text>
            <text x={x + w / 2} y="88" fontSize="8" fill="rgba(255,255,255,0.4)" textAnchor="middle" fontFamily="monospace">prev: 0x0a1...</text>
            {i < blocs.length - 1 && (
              <line x1={x + w} y1="65" x2={x + w + gap} y2="65" stroke="rgba(0,255,209,0.5)" strokeWidth="1.5" markerEnd="url(#arrB)" />
            )}
          </g>
        )
      })}
      <defs>
        <marker id="arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M1 1L9 5L1 9" fill="none" stroke="rgba(0,255,209,0.6)" strokeWidth="1.5" />
        </marker>
      </defs>
    </svg>
  )
}

// ── Visualisation : chiffrement ────────────────────────────────────────────────
function Chiffrement() {
  return (
    <svg viewBox="0 0 380 140" className="w-full h-auto">
      <rect x="10" y="45" width="90" height="50" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
      <text x="55" y="75" fontSize="10" fill="rgba(255,255,255,0.7)" textAnchor="middle" fontFamily="monospace">"motdepasse"</text>
      <line x1="100" y1="70" x2="150" y2="70" stroke="var(--brand-gold)" strokeWidth="1.5" markerEnd="url(#arrC)" />
      <text x="125" y="60" fontSize="18" textAnchor="middle">🔒</text>
      <rect x="150" y="45" width="90" height="50" rx="8" fill="rgba(255,215,0,0.1)" stroke="var(--brand-gold)" strokeWidth="1.5" />
      <text x="195" y="70" fontSize="9" fill="var(--brand-gold)" textAnchor="middle" fontFamily="monospace">hash(sha256)</text>
      <text x="195" y="82" fontSize="7" fill="rgba(255,255,255,0.4)" textAnchor="middle" fontFamily="monospace">= 8f4e3...</text>
      <line x1="240" y1="70" x2="290" y2="70" stroke="rgba(0,255,209,0.6)" strokeWidth="1.5" markerEnd="url(#arrC2)" />
      <rect x="290" y="45" width="80" height="50" rx="8" fill="rgba(0,255,209,0.08)" stroke="rgba(0,255,209,0.4)" strokeWidth="1" />
      <text x="330" y="70" fontSize="9" fill="rgba(0,255,209,0.8)" textAnchor="middle">Stocké en</text>
      <text x="330" y="82" fontSize="9" fill="rgba(0,255,209,0.8)" textAnchor="middle">base ✅</text>
      <defs>
        <marker id="arrC" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M1 1L9 5L1 9" fill="none" stroke="var(--brand-gold)" strokeWidth="1.5" />
        </marker>
        <marker id="arrC2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M1 1L9 5L1 9" fill="none" stroke="rgba(0,255,209,0.6)" strokeWidth="1.5" />
        </marker>
      </defs>
    </svg>
  )
}

const CodeBlock = ({ children }) => (
  <pre className="rounded-xl p-4 overflow-x-auto text-xs leading-relaxed"
    style={{ background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.08)', color: '#D4EFFF', fontFamily: "'JetBrains Mono', monospace" }}>
    <code>{children}</code>
  </pre>
)

export default function FormationBlockchainPage() {
  return (
    <div className="min-h-screen px-6 py-24">

      {/* Hero */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <span className="brand-badge brand-badge-cyan mb-4 inline-block">⛓️ Formation complète</span>
        <h1 className="text-3xl md:text-5xl font-bold mb-4" style={{ color: 'var(--brand-white)' }}>
          Blockchain & Sécurité
        </h1>
        <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Comprends comment sécuriser une application et construire sur la blockchain —
          du hachage cryptographique à ton premier smart contract déployé.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <Link href="/inscription">
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="brand-btn brand-btn-cyan">
              S'inscrire à cette formation →
            </motion.button>
          </Link>
        </div>
      </div>

      {/* Lien avec le Computational Thinking */}
      <div className="max-w-4xl mx-auto mb-16">
        <div className="brand-card p-6 md:p-8">
          <span className="brand-badge brand-badge-cyan mb-4 inline-block">🧠 Fondé sur le Computational Thinking</span>
          <h2 className="text-xl font-bold mb-3" style={{ color: 'var(--brand-white)' }}>
            La securite repose entierement sur les mathematiques
          </h2>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
            La cryptographie est une branche directe des mathematiques : theorie des nombres pour le chiffrement, fonctions de hachage non reversibles, structures arborescentes pour verifier une blockchain sans tout recalculer. Comprendre la securite, c est appliquer la meme rigueur logique que resoudre un probleme mathematique, chaque etape doit etre prouvee, pas supposee.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: '🔢', t: 'Theorie des nombres', d: 'La base du chiffrement asymetrique et des cles publiques.' },
              { icon: '🧩', t: 'Fonctions de hachage', d: 'Des fonctions mathematiques a sens unique, impossibles a inverser.' },
              { icon: '🌳', t: 'Structures arborescentes', d: 'Arbres de Merkle pour verifier une blockchain efficacement.' },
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
          Pourquoi la blockchain et la sécurité ?
        </h2>
        <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Chaque application gère des données sensibles — mots de passe, paiements, identités.
          La sécurité n'est plus optionnelle, et la blockchain redéfinit la confiance numérique
          dans la finance, la traçabilité et les contrats. Deux compétences rares et très demandées.
        </p>
      </div>

      {/* Exemple 1 */}
      <div className="max-w-5xl mx-auto mb-16">
        <div className="text-center mb-8">
          <span className="brand-badge brand-badge-cyan mb-3 inline-block">⛓️ Exemple concret — Blockchain</span>
          <h2 className="text-2xl font-bold" style={{ color: 'var(--brand-white)' }}>
            Ton premier smart contract Solidity
          </h2>
        </div>
        <div className="brand-card p-6 md:p-8">
          <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--brand-white)' }}>Objectif :</strong> écrire un contrat qui
            stocke une valeur sur la blockchain, lisible et modifiable par n'importe qui.
          </p>
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Le smart contract</p>
              <CodeBlock>{`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Stockage {
    uint256 private valeur;

    function ecrire(uint256 _v) public {
        valeur = _v;
    }

    function lire() public view
        returns (uint256) {
        return valeur;
    }
}`}</CodeBlock>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Chaîne de blocs</p>
              <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <ChaineBlocs />
              </div>
              <p className="text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
                Chaque bloc contient le hash du précédent — impossible de modifier l'historique sans casser toute la chaîne.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Exemple 2 */}
      <div className="max-w-5xl mx-auto mb-20">
        <div className="text-center mb-8">
          <span className="brand-badge brand-badge-gold mb-3 inline-block">🔐 Exemple concret — Sécurité</span>
          <h2 className="text-2xl font-bold" style={{ color: 'var(--brand-white)' }}>
            Ne jamais stocker un mot de passe en clair
          </h2>
        </div>
        <div className="brand-card p-6 md:p-8">
          <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--brand-white)' }}>Principe :</strong> un mot de passe ne se
            stocke jamais tel quel — on stocke son empreinte (hash), impossible à inverser.
          </p>
          <div className="grid md:grid-cols-2 gap-6 items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Hachage en Python</p>
              <CodeBlock>{`import hashlib

mot_de_passe = "motdepasse"

hash_securise = hashlib.sha256(
    mot_de_passe.encode()
).hexdigest()

print(hash_securise)
# 8f4e3a9c... (irréversible)`}</CodeBlock>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Le flux de hachage</p>
              <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <Chiffrement />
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
            { n: '2', t: 'Exercices guidés', d: 'QCM et analyses de code pour repérer les failles.' },
            { n: '3', t: 'Projet pratique', d: 'Tu déploies un contrat ou sécurises une vraie appli.' },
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

      {/* Stack technique */}
      <div className="max-w-4xl mx-auto mb-20">
        <h2 className="text-2xl font-bold text-center mb-8" style={{ color: 'var(--brand-white)' }}>
          Les outils que tu vas maîtriser
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: '⛓️', name: 'Ethereum' },
            { icon: '📜', name: 'Solidity' },
            { icon: '👛', name: 'MetaMask' },
            { icon: '🧪', name: 'Testnet' },
            { icon: '🔐', name: 'Cryptographie' },
            { icon: '🛡️', name: 'OWASP Top 10' },
            { icon: '🔍', name: 'Audit de code' },
            { icon: '🔑', name: 'JWT / Auth' },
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
          { icon: '🧪', label: 'Testnet gratuit', text: 'Aucun vrai argent en jeu pendant l\'apprentissage' },
          { icon: '👨‍🏫', label: 'Suivi personnalisé', text: 'Code et contrats revus par le prof' },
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
          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="brand-btn brand-btn-cyan text-base px-8 py-3">
            Commencer Blockchain & Sécurité →
          </motion.button>
        </Link>
        <p className="mt-4 text-sm">
          <Link href="/formations" style={{ color: 'var(--brand-cyan)' }}>← Voir toutes nos formations</Link>
        </p>
      </div>

    </div>
  )
}
