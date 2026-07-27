'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'

const PROGRAMME = [
  {
    niveau: '🎮 Fondations Game Dev',
    points: [
      'Logique de jeu et la "game loop"',
      'Prise en main de Godot Engine',
      'Scènes, sprites et animations 2D',
      'Déplacement et contrôle du joueur',
    ],
  },
  {
    niveau: '🕹️ Gameplay & Mécaniques',
    points: [
      'Scripts en GDScript — collisions, score, vies',
      'Physique 2D et détection de collisions',
      'IA basique pour ennemis et PNJ',
      'Interface utilisateur — menus, HUD, score',
    ],
  },
  {
    niveau: '🚀 Publication',
    points: [
      'Sons, musique et polish du gameplay',
      'Tests et optimisation des performances',
      'Export multi-plateforme (Web, Windows, Android)',
      'Publication sur itch.io ou Google Play',
    ],
  },
]

const COMPETENCES = [
  'Concevoir une boucle de jeu (game loop) fonctionnelle',
  'Scripter des mécaniques de gameplay (déplacement, collisions, score)',
  'Créer une interface utilisateur de jeu (menus, HUD)',
  'Gérer les collisions et la physique 2D',
  'Intégrer une IA simple pour les ennemis',
  'Publier un jeu jouable sur une vraie plateforme',
]

const FAQ = [
  {
    q: 'Quel moteur de jeu utilise-t-on ?',
    r: 'Godot Engine — gratuit, open-source et léger, avec un langage de script simple (GDScript) proche de Python. Idéal pour apprendre sans complexité inutile.',
  },
  {
    q: 'Faut-il savoir dessiner ou faire du graphisme ?',
    r: 'Non. On fournit des assets graphiques tout prêts — l\'accent est mis sur la logique et la programmation du gameplay, pas sur l\'art visuel.',
  },
  {
    q: 'Peut-on créer un vrai jeu jouable à la fin ?',
    r: 'Oui. Le projet final est un jeu complet, jouable, exportable et publiable sur itch.io ou en APK Android.',
  },
  {
    q: 'Quelle différence avec juste "jouer aux jeux vidéo" ?',
    r: 'Ici, tu apprends à construire les mécaniques qui existent derrière un jeu : déplacement, collisions, score, IA — la logique que les studios utilisent vraiment.',
  },
]

// ── Visualisation : la boucle de jeu (game loop) ──────────────────────────────
function GameLoop() {
  const W = 320, H = 260
  const cx = W / 2, cy = H / 2, r = 90
  const etapes = [
    { angle: -90,  label: 'Input',  icon: '🎮' },
    { angle: 30,   label: 'Update', icon: '⚙️' },
    { angle: 150,  label: 'Render', icon: '🖼️' },
  ]
  const pos = (angle) => ({
    x: cx + r * Math.cos((angle * Math.PI) / 180),
    y: cy + r * Math.sin((angle * Math.PI) / 180),
  })
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(0,255,209,0.2)" strokeWidth="1.5" strokeDasharray="4 3" />
      {etapes.map((e) => {
        const p = pos(e.angle)
        return (
          <g key={e.label}>
            <circle cx={p.x} cy={p.y} r="30" fill="rgba(0,255,209,0.1)" stroke="rgba(0,255,209,0.4)" strokeWidth="1.5" />
            <text x={p.x} y={p.y - 2} fontSize="16" textAnchor="middle">{e.icon}</text>
            <text x={p.x} y={p.y + 16} fontSize="9" fill="rgba(255,255,255,0.7)" textAnchor="middle" fontFamily="monospace">{e.label}</text>
          </g>
        )
      })}
      <text x={cx} y={cy + 4} fontSize="9" fill="rgba(255,255,255,0.4)" textAnchor="middle">60 fois / sec</text>
    </svg>
  )
}

// ── Visualisation : détection de collision ────────────────────────────────────
function CollisionBox() {
  return (
    <svg viewBox="0 0 380 200" className="w-full h-auto">
      <rect x="40" y="60" width="90" height="90" rx="6" fill="rgba(0,170,255,0.15)" stroke="rgba(0,170,255,0.5)" strokeWidth="1.5" />
      <text x="85" y="110" fontSize="20" textAnchor="middle">🧍</text>
      <rect x="150" y="80" width="70" height="70" rx="6" fill="rgba(255,90,90,0.15)" stroke="rgba(255,90,90,0.5)" strokeWidth="1.5" />
      <text x="185" y="120" fontSize="18" textAnchor="middle">👾</text>
      <rect x="130" y="70" width="90" height="90" rx="4" fill="rgba(255,215,0,0.12)" stroke="var(--brand-gold)" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="270" y="70" fontSize="10" fill="var(--brand-gold)">⚠️ collision</text>
      <text x="270" y="88" fontSize="10" fill="var(--brand-gold)">détectée !</text>
      <text x="270" y="130" fontSize="9" fill="rgba(255,255,255,0.4)" fontFamily="monospace">if collide:</text>
      <text x="270" y="144" fontSize="9" fill="rgba(255,255,255,0.4)" fontFamily="monospace">  perdre_vie()</text>
    </svg>
  )
}

const CodeBlock = ({ children }) => (
  <pre className="rounded-xl p-4 overflow-x-auto text-xs leading-relaxed"
    style={{ background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.08)', color: '#D4EFFF', fontFamily: "'JetBrains Mono', monospace" }}>
    <code>{children}</code>
  </pre>
)

export default function FormationGamingPage() {
  return (
    <div className="min-h-screen px-6 py-24">

      {/* Hero */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <span className="brand-badge brand-badge-gold mb-4 inline-block">🎮 Formation complète</span>
        <h1 className="text-3xl md:text-5xl font-bold mb-4" style={{ color: 'var(--brand-white)' }}>
          Gaming — Création de jeux vidéo
        </h1>
        <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Passe de l'autre côté de l'écran : conçois et code tes propres jeux, de la boucle de jeu
          jusqu'à la publication d'un vrai jeu jouable.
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
            Chaque jeu video est construit sur des mathematiques
          </h2>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
            Derriere chaque saut, chaque tir, chaque collision, il y a de la trigonometrie, des vecteurs et des probabilites. Concevoir un jeu, c est appliquer directement le Computational Thinking : decomposer une mecanique de jeu en regles simples, et les faire tourner en boucle des dizaines de fois par seconde.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: '📏', t: 'Vecteurs et trigonometrie', d: 'Deplacements, angles de tir, rebonds physiques.' },
              { icon: '🎲', t: 'Probabilites', d: 'Loot aleatoire, comportement d ennemis, evenements de jeu.' },
              { icon: '🧭', t: 'Algorithmique', d: 'Pathfinding et intelligence artificielle des personnages.' },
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
          Pourquoi le développement de jeux vidéo ?
        </h2>
        <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          L'industrie du jeu vidéo génère plus que le cinéma et la musique réunis. Derrière chaque
          jeu se cachent de la logique, des algorithmes et des mécaniques bien pensées — exactement
          les compétences que tu développes ici, avec un moteur professionnel gratuit.
        </p>
      </div>

      {/* Exemple 1 */}
      <div className="max-w-5xl mx-auto mb-16">
        <div className="text-center mb-8">
          <span className="brand-badge brand-badge-cyan mb-3 inline-block">🔁 Exemple concret — Game Loop</span>
          <h2 className="text-2xl font-bold" style={{ color: 'var(--brand-white)' }}>
            Le cœur battant de tout jeu vidéo
          </h2>
        </div>
        <div className="brand-card p-6 md:p-8">
          <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--brand-white)' }}>Principe :</strong> chaque jeu répète en
            boucle 3 étapes, des dizaines de fois par seconde, pour donner l'illusion du mouvement.
          </p>
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Script GDScript (Godot)</p>
              <CodeBlock>{`extends CharacterBody2D

var vitesse = 200

func _physics_process(delta):
    var direction = Input.get_vector(
        "gauche", "droite", "haut", "bas"
    )
    velocity = direction * vitesse
    move_and_slide()`}</CodeBlock>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>La boucle de jeu</p>
              <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <GameLoop />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exemple 2 */}
      <div className="max-w-5xl mx-auto mb-20">
        <div className="text-center mb-8">
          <span className="brand-badge brand-badge-gold mb-3 inline-block">💥 Exemple concret — Collisions</span>
          <h2 className="text-2xl font-bold" style={{ color: 'var(--brand-white)' }}>
            Détecter quand le joueur touche un ennemi
          </h2>
        </div>
        <div className="brand-card p-6 md:p-8">
          <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--brand-white)' }}>Objectif :</strong> réagir automatiquement
            quand deux objets du jeu se touchent — la base de tout système de dégâts ou de score.
          </p>
          <div className="grid md:grid-cols-2 gap-6 items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Détection de collision</p>
              <CodeBlock>{`func _on_area_entered(zone):
    if zone.is_in_group("ennemi"):
        vies -= 1
        print("Touché ! Vies restantes:", vies)
        if vies <= 0:
            game_over()`}</CodeBlock>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Visualisation des hitbox</p>
              <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <CollisionBox />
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
            { n: '2', t: 'Exercices guidés', d: 'QCM et exercices de complétion de script.' },
            { n: '3', t: 'Mini-jeu', d: 'Tu construis une mécanique de jeu complète et jouable.' },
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
            { icon: '🎮', name: 'Godot Engine' },
            { icon: '📜', name: 'GDScript' },
            { icon: '🎨', name: 'Sprites & Animation' },
            { icon: '💥', name: 'Physique 2D' },
            { icon: '🤖', name: 'IA de PNJ' },
            { icon: '🖼️', name: 'Design UI/HUD' },
            { icon: '🔊', name: 'Son & Musique' },
            { icon: '📦', name: 'Export multi-plateforme' },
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
          { icon: '🎮', label: 'Projets jouables', text: 'Chaque module se termine par un jeu testable' },
          { icon: '👨‍🏫', label: 'Suivi personnalisé', text: 'Code et gameplay corrigés par le prof' },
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
            Commencer Gaming →
          </motion.button>
        </Link>
        <p className="mt-4 text-sm">
          <Link href="/formations" style={{ color: 'var(--brand-cyan)' }}>← Voir toutes nos formations</Link>
        </p>
      </div>

    </div>
  )
}
