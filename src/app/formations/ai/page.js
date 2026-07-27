'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'

const PROGRAMME = [
  {
    niveau: '🐍 Fondations Data',
    points: [
      'Python pour la data — NumPy, Pandas',
      'Statistiques essentielles — moyenne, variance, corrélation',
      'Algèbre linéaire appliquée — vecteurs, matrices',
      'Nettoyage et préparation d\'un dataset réel',
    ],
  },
  {
    niveau: '🤖 Machine Learning',
    points: [
      'Régression linéaire & logistique',
      'Arbres de décision, forêts aléatoires',
      'Classification avec Scikit-learn',
      'Évaluer un modèle — accuracy, precision, recall',
    ],
  },
  {
    niveau: '🧠 Deep Learning & IA appliquée',
    points: [
      'Réseaux de neurones — perceptron, couches, activation',
      'TensorFlow / Keras — construire et entraîner un modèle',
      'Notions de vision par ordinateur et NLP',
      'Déployer un modèle IA simple et utilisable',
    ],
  },
]

const COMPETENCES = [
  'Nettoyer et préparer un dataset avec Pandas',
  'Entraîner et évaluer un modèle de classification ou de régression',
  'Comprendre le fonctionnement d\'un réseau de neurones',
  'Utiliser Scikit-learn et Keras pour construire des modèles',
  'Choisir la bonne métrique pour évaluer un modèle',
  'Déployer un modèle IA pour qu\'il soit utilisable en pratique',
]

const FAQ = [
  {
    q: 'Faut-il un niveau très avancé en maths ?',
    r: 'On revoit les bases nécessaires (algèbre linéaire, statistiques) directement appliquées au code. Avoir suivi Mathématiques & Python aide beaucoup, mais n\'est pas obligatoire.',
  },
  {
    q: 'Quelle différence entre Machine Learning et Deep Learning ?',
    r: 'Le Machine Learning couvre des modèles plus simples (régression, arbres de décision). Le Deep Learning utilise des réseaux de neurones profonds, pour des problèmes plus complexes comme la vision ou le langage.',
  },
  {
    q: 'Quels outils utilise-t-on ?',
    r: 'Python, avec les bibliothèques standards du métier : NumPy, Pandas, Scikit-learn, TensorFlow/Keras, dans des notebooks Jupyter ou Google Colab.',
  },
  {
    q: 'Peut-on créer un vrai projet IA à la fin ?',
    r: 'Oui. Le projet final consiste à entraîner un modèle sur un dataset réel, l\'évaluer correctement, puis le rendre utilisable via une petite interface ou une API.',
  },
]

// ── Visualisation : réseau de neurones ────────────────────────────────────────
function ReseauNeurones() {
  const W = 380, H = 260
  const couches = [
    { x: 50,  n: 3, label: 'Entrée' },
    { x: 190, n: 4, label: 'Cachée' },
    { x: 330, n: 2, label: 'Sortie' },
  ]
  const positions = couches.map((c) => {
    const gap = H / (c.n + 1)
    return Array.from({ length: c.n }, (_, i) => ({ x: c.x, y: gap * (i + 1) }))
  })

  return (
    <svg viewBox={`0 0 ${W} ${H + 30}`} className="w-full h-auto">
      {positions.slice(0, -1).map((couche, ci) =>
        couche.map((p1, i) =>
          positions[ci + 1].map((p2, j) => (
            <line
              key={`${ci}-${i}-${j}`}
              x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
              stroke="rgba(0,255,209,0.15)" strokeWidth="1"
            />
          ))
        )
      )}
      {positions.map((couche, ci) =>
        couche.map((p, i) => (
          <circle key={`${ci}-${i}`} cx={p.x} cy={p.y} r="10"
            fill={ci === 1 ? 'rgba(0,170,255,0.25)' : 'rgba(0,255,209,0.2)'}
            stroke={ci === 1 ? 'rgba(0,170,255,0.6)' : 'rgba(0,255,209,0.6)'} strokeWidth="1.5" />
        ))
      )}
      {couches.map((c) => (
        <text key={c.label} x={c.x} y={H + 20} fontSize="10" fill="rgba(255,255,255,0.5)" textAnchor="middle" fontFamily="monospace">
          {c.label}
        </text>
      ))}
    </svg>
  )
}

// ── Visualisation : courbe de perte (loss) qui diminue avec l'entraînement ────
function CourbeApprentissage() {
  const W = 400, H = 220, pad = 34
  const epochs = 30
  const loss = (e) => 0.9 * Math.exp(-e / 8) + 0.05
  const toPx = (e) => pad + (e / epochs) * (W - 2 * pad)
  const toPy = (l) => H - pad - (l / 1) * (H - 2 * pad)

  const path = Array.from({ length: epochs + 1 }, (_, e) => e)
    .map((e, i) => `${i === 0 ? 'M' : 'L'} ${toPx(e).toFixed(1)} ${toPy(loss(e)).toFixed(1)}`)
    .join(' ')

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
      <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="rgba(168,200,230,0.4)" />
      <line x1={pad} y1={pad} x2={pad} y2={H - pad} stroke="rgba(168,200,230,0.4)" />
      <path d={path} fill="none" stroke="var(--brand-gold)" strokeWidth="2.5" />
      <text x={pad} y={pad - 8} fontSize="9" fill="rgba(255,255,255,0.5)">loss</text>
      <text x={W - pad} y={H - pad + 16} fontSize="9" fill="rgba(255,255,255,0.5)" textAnchor="end">epochs</text>
    </svg>
  )
}

const CodeBlock = ({ children }) => (
  <pre className="rounded-xl p-4 overflow-x-auto text-xs leading-relaxed"
    style={{ background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.08)', color: '#D4EFFF', fontFamily: "'JetBrains Mono', monospace" }}>
    <code>{children}</code>
  </pre>
)

export default function FormationAiPage() {
  return (
    <div className="min-h-screen px-6 py-24">

      {/* Hero */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <span className="brand-badge brand-badge-cyan mb-4 inline-block">🤖 Formation complète</span>
        <h1 className="text-3xl md:text-5xl font-bold mb-4" style={{ color: 'var(--brand-white)' }}>
          IA & Machine Learning
        </h1>
        <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Comprends et construis de vrais modèles d'intelligence artificielle — de la première
          régression linéaire jusqu'au réseau de neurones que tu entraînes toi-même.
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
            L IA, c est des mathematiques qui apprennent
          </h2>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
            Aucune formation ne repose plus directement sur les mathematiques que l intelligence artificielle : algebre lineaire pour representer les donnees, statistiques et probabilites pour predire, optimisation pour ajuster un modele. Le Computational Thinking developpe en maths, decomposer un probleme, generaliser une regle, est exactement ce qui permet de comprendre comment une machine apprend.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: '📐', t: 'Algebre lineaire', d: 'Vecteurs et matrices sont le langage des reseaux de neurones.' },
              { icon: '🎲', t: 'Statistiques', d: 'Chaque prediction repose sur des probabilites calculees.' },
              { icon: '📉', t: 'Optimisation', d: 'Entrainer un modele, c est minimiser une fonction, comme en analyse.' },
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
          Pourquoi l'IA & le Machine Learning ?
        </h2>
        <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          L'intelligence artificielle transforme déjà la santé, la finance, l'industrie et le
          quotidien numérique. Comprendre comment un modèle apprend — pas seulement l'utiliser —
          est l'une des compétences les plus recherchées et les mieux rémunérées de la décennie,
          en Tunisie comme à l'international.
        </p>
      </div>

      {/* Exemple 1 */}
      <div className="max-w-5xl mx-auto mb-16">
        <div className="text-center mb-8">
          <span className="brand-badge brand-badge-cyan mb-3 inline-block">📊 Exemple concret — Machine Learning</span>
          <h2 className="text-2xl font-bold" style={{ color: 'var(--brand-white)' }}>
            Entraîner ton premier modèle de classification
          </h2>
        </div>
        <div className="brand-card p-6 md:p-8">
          <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--brand-white)' }}>Objectif :</strong> à partir de données
            réelles, entraîner un modèle capable de classer de nouvelles observations.
          </p>
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Le code Python</p>
              <CodeBlock>{`from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score

X_train, X_test, y_train, y_test = \\
    train_test_split(X, y, test_size=0.2)

modele = DecisionTreeClassifier()
modele.fit(X_train, y_train)

predictions = modele.predict(X_test)
print("Précision :",
      accuracy_score(y_test, predictions))`}</CodeBlock>
            </div>
            <div className="flex flex-col items-center gap-3">
              <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Le réseau de neurones (aperçu)</p>
              <div className="rounded-xl p-3 w-full" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <ReseauNeurones />
              </div>
            </div>
          </div>
          <p className="mt-5 text-sm" style={{ color: 'var(--text-secondary)' }}>
            En quelques lignes, ton modèle apprend à reconnaître des motifs dans les données —
            exactement le principe derrière la reconnaissance d'image ou la recommandation de contenu.
          </p>
        </div>
      </div>

      {/* Exemple 2 */}
      <div className="max-w-5xl mx-auto mb-20">
        <div className="text-center mb-8">
          <span className="brand-badge brand-badge-gold mb-3 inline-block">📉 Exemple concret — Deep Learning</span>
          <h2 className="text-2xl font-bold" style={{ color: 'var(--brand-white)' }}>
            Observer un réseau de neurones apprendre
          </h2>
        </div>
        <div className="brand-card p-6 md:p-8">
          <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--brand-white)' }}>Objectif :</strong> entraîner un petit
            réseau de neurones avec Keras et observer sa courbe d'erreur diminuer à chaque epoch.
          </p>
          <div className="grid md:grid-cols-2 gap-6 items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Le modèle Keras</p>
              <CodeBlock>{`from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense

modele = Sequential([
    Dense(16, activation='relu'),
    Dense(8, activation='relu'),
    Dense(1, activation='sigmoid'),
])

modele.compile(optimizer='adam',
               loss='binary_crossentropy')

historique = modele.fit(
    X_train, y_train, epochs=30
)`}</CodeBlock>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Courbe d'apprentissage</p>
              <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <CourbeApprentissage />
              </div>
              <p className="text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
                Plus la courbe descend, plus le modèle réduit ses erreurs — c'est ça, "apprendre".
              </p>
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
            { n: '1', t: 'Cours théorique', d: 'Le concept expliqué simplement, avec vidéo replay de la séance.' },
            { n: '2', t: 'Exercices guidés', d: 'QCM et exercices de complétion pour ancrer la notion.' },
            { n: '3', t: 'Projet Data', d: 'Tu entraînes et évalues un modèle sur un vrai dataset.' },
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
          Le stack que tu vas maîtriser
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: '🐍', name: 'Python' },
            { icon: '🔢', name: 'NumPy' },
            { icon: '🐼', name: 'Pandas' },
            { icon: '📈', name: 'Matplotlib' },
            { icon: '🌳', name: 'Scikit-learn' },
            { icon: '🧠', name: 'TensorFlow / Keras' },
            { icon: '📓', name: 'Jupyter Notebook' },
            { icon: '☁️', name: 'Google Colab' },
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
          { icon: '📊', label: 'Vrais datasets', text: 'Tu travailles sur des données réelles, pas des exemples jouets' },
          { icon: '👨‍🏫', label: 'Suivi personnalisé', text: 'Modèles et code corrigés par le prof' },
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
            Commencer IA & Machine Learning →
          </motion.button>
        </Link>
        <p className="mt-4 text-sm">
          <Link href="/formations" style={{ color: 'var(--brand-cyan)' }}>← Voir toutes nos formations</Link>
        </p>
      </div>

    </div>
  )
}
