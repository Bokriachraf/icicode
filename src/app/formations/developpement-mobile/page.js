'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'

const PROGRAMME = [
  {
    niveau: '📱 Fondations Mobile',
    points: [
      'Comprendre l\'architecture d\'une application mobile',
      'React Native — composants, props, state, navigation',
      'Expo — démarrer rapidement sur iOS et Android',
      'StyleSheet — mise en page Flexbox sur mobile',
    ],
  },
  {
    niveau: '⚡ Features Avancées',
    points: [
      'Navigation multi-écrans avec React Navigation',
      'Appels API REST depuis une app mobile',
      'Stockage local avec AsyncStorage',
      'Caméra, géolocalisation, notifications push',
    ],
  },
  {
    niveau: '🚀 Publication & Production',
    points: [
      'Optimisation des performances mobiles',
      'Tests sur émulateur et appareil réel',
      'Build et publication sur Google Play Store',
      'Publication sur l\'App Store Apple',
    ],
  },
]

const COMPETENCES = [
  'Créer une application mobile qui tourne sur iOS et Android',
  'Connecter une app mobile à une API backend',
  'Gérer la navigation entre plusieurs écrans',
  'Utiliser la caméra, la géolocalisation et les notifications',
  'Publier une application sur le Google Play Store',
  'Lire et comprendre une interface Figma pour la coder',
]

const FAQ = [
  {
    q: 'Faut-il avoir un iPhone ou Android pour suivre ?',
    r: 'Non. On utilise Expo Go — une app gratuite qui permet de tester directement sur ton téléphone via un QR code, iOS ou Android.',
  },
  {
    q: 'Quelle différence entre React Native et Flutter ?',
    r: 'On enseigne React Native car il utilise JavaScript — la même langue que le web. Si tu as déjà fait du React, tu seras à l\'aise immédiatement.',
  },
  {
    q: 'Peut-on publier une vraie app à la fin ?',
    r: 'Oui. Le dernier module du programme couvre le build et la publication sur Play Store et App Store avec un compte développeur.',
  },
  {
    q: 'Faut-il connaître le développement web avant ?',
    r: 'Une base en JavaScript est recommandée. Si tu as suivi notre formation Développement Web, tu es parfaitement prêt.',
  },
]

// ── Visualisation : anatomie d'un écran mobile ────────────────────────────────
function AnatomieEcran() {
  return (
    <svg viewBox="0 0 220 380" className="w-full h-auto max-w-[180px] mx-auto">
      {/* Téléphone */}
      <rect x="10" y="10" width="200" height="360" rx="24" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
      {/* Encoche */}
      <rect x="70" y="18" width="80" height="14" rx="7" fill="rgba(255,255,255,0.08)" />
      {/* Status bar */}
      <rect x="20" y="40" width="180" height="24" rx="4" fill="rgba(0,255,209,0.06)" stroke="rgba(0,255,209,0.2)" strokeWidth="1" />
      <text x="110" y="56" fontSize="9" fill="rgba(0,255,209,0.7)" textAnchor="middle" fontFamily="monospace">{'<StatusBar />'}</text>
      {/* Header */}
      <rect x="20" y="72" width="180" height="36" rx="4" fill="rgba(0,170,255,0.08)" stroke="rgba(0,170,255,0.25)" strokeWidth="1" />
      <text x="110" y="94" fontSize="9" fill="rgba(0,170,255,0.8)" textAnchor="middle" fontFamily="monospace">{'<Header />'}</text>
      {/* Contenu */}
      <rect x="20" y="116" width="180" height="160" rx="4" fill="rgba(255,200,60,0.05)" stroke="rgba(255,200,60,0.2)" strokeWidth="1" />
      <text x="110" y="196" fontSize="9" fill="rgba(255,200,60,0.7)" textAnchor="middle" fontFamily="monospace">{'<ScrollView />'}</text>
      {/* Cards */}
      <rect x="30" y="126" width="160" height="36" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <rect x="30" y="170" width="160" height="36" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <rect x="30" y="214" width="160" height="36" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      {/* Tab bar */}
      <rect x="20" y="284" width="180" height="48" rx="4" fill="rgba(0,255,209,0.06)" stroke="rgba(0,255,209,0.2)" strokeWidth="1" />
      <text x="110" y="312" fontSize="9" fill="rgba(0,255,209,0.7)" textAnchor="middle" fontFamily="monospace">{'<TabNavigator />'}</text>
      {/* Bouton home */}
      <circle cx="110" cy="348" r="10" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)" />
    </svg>
  )
}

// ── Visualisation : navigation entre écrans ───────────────────────────────────
function NavigationFlow() {
  const screens = [
    { x: 30,  label: 'Login',   color: 'rgba(0,255,209,0.15)',  border: 'rgba(0,255,209,0.4)' },
    { x: 160, label: 'Home',    color: 'rgba(0,170,255,0.12)',  border: 'rgba(0,170,255,0.35)' },
    { x: 290, label: 'Détail',  color: 'rgba(255,200,60,0.1)', border: 'rgba(255,200,60,0.3)' },
  ]
  return (
    <svg viewBox="0 0 400 140" className="w-full h-auto">
      <defs>
        <marker id="arrM" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M1 2L8 5L1 8" fill="none" stroke="rgba(0,255,209,0.6)" strokeWidth="1.5" />
        </marker>
      </defs>
      {screens.map((s) => (
        <g key={s.label}>
          <rect x={s.x} y="30" width="100" height="70" rx="10"
            fill={s.color} stroke={s.border} strokeWidth="1" />
          <text x={s.x + 50} y="70" fontSize="11" fill="rgba(255,255,255,0.8)"
            textAnchor="middle" fontFamily="monospace">{s.label}</text>
          <rect x={s.x + 15} y="80" width="70" height="10" rx="3" fill="rgba(255,255,255,0.06)" />
        </g>
      ))}
      {/* Flèches */}
      <line x1="132" y1="65" x2="158" y2="65" stroke="rgba(0,255,209,0.6)" strokeWidth="1.5" markerEnd="url(#arrM)" />
      <text x="145" y="58" fontSize="8" fill="rgba(0,255,209,0.6)" textAnchor="middle">navigate()</text>
      <line x1="262" y1="65" x2="288" y2="65" stroke="rgba(0,255,209,0.6)" strokeWidth="1.5" markerEnd="url(#arrM)" />
      <text x="275" y="58" fontSize="8" fill="rgba(0,255,209,0.6)" textAnchor="middle">push()</text>
      {/* Retour */}
      <line x1="288" y1="82" x2="262" y2="82" stroke="rgba(255,200,60,0.5)" strokeWidth="1" strokeDasharray="3 2" />
      <line x1="158" y1="82" x2="132" y2="82" stroke="rgba(255,200,60,0.5)" strokeWidth="1" strokeDasharray="3 2" />
      <text x="200" y="115" fontSize="8" fill="rgba(255,200,60,0.5)" textAnchor="middle">goBack() ←</text>
    </svg>
  )
}

const CodeBlock = ({ children }) => (
  <pre className="rounded-xl p-4 overflow-x-auto text-xs leading-relaxed"
    style={{ background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.08)', color: '#D4EFFF', fontFamily: "'JetBrains Mono', monospace" }}>
    <code>{children}</code>
  </pre>
)

export default function FormationDevMobilePage() {
  return (
    <div className="min-h-screen px-6 py-24">

      {/* Hero */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <span className="brand-badge brand-badge-cyan mb-4 inline-block">📱 Formation complète</span>
        <h1 className="text-3xl md:text-5xl font-bold mb-4" style={{ color: 'var(--brand-white)' }}>
          Développement Mobile
        </h1>
        <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Crée des applications iOS et Android avec React Native — un seul code,
          deux plateformes. De l'écran de login à la publication sur le store.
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
            Une app mobile, c'est de la logique et des calculs en mouvement
          </h2>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
            Derriere chaque animation fluide, chaque calcul de distance en geolocalisation, chaque gestion d etat qui met a jour l ecran, il y a le meme raisonnement algorithmique que tu developpes en maths : decomposer l etat de l app en variables, definir des regles de transition claires, et anticiper tous les cas possibles.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: '📈', t: 'Fonctions d animation', d: 'Les courbes d easing sont de vraies fonctions mathematiques.' },
              { icon: '📍', t: 'Calcul geometrique', d: 'Distance, coordonnees GPS, zones de detection.' },
              { icon: '🔀', t: 'Logique d etat', d: 'Chaque interaction est une transition conditionnelle claire.' },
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
          Pourquoi le développement mobile ?
        </h2>
        <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          En 2026, plus de 6 milliards de personnes utilisent un smartphone. Chaque startup,
          chaque commerce, chaque service public a besoin d'une app mobile. Les développeurs
          mobile sont parmi les profils les plus recherchés et les mieux rémunérés — en Tunisie
          comme à l'international en remote.
        </p>
      </div>

      {/* Exemple 1 : premier composant */}
      <div className="max-w-5xl mx-auto mb-16">
        <div className="text-center mb-8">
          <span className="brand-badge brand-badge-cyan mb-3 inline-block">📱 Exemple concret — Premier écran</span>
          <h2 className="text-2xl font-bold" style={{ color: 'var(--brand-white)' }}>
            Anatomie d'une application React Native
          </h2>
        </div>
        <div className="brand-card p-6 md:p-8">
          <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--brand-white)' }}>Ce que tu vas faire :</strong> créer
            ton premier écran mobile avec un bouton interactif — exactement comme n'importe quelle vraie app.
          </p>
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Le code React Native</p>
              <CodeBlock>{`import { View, Text, TouchableOpacity,
  StyleSheet } from 'react-native'
import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>
        Mon App 📱
      </Text>
      <Text style={styles.compteur}>
        {count} clics
      </Text>
      <TouchableOpacity
        style={styles.btn}
        onPress={() => setCount(count + 1)}
      >
        <Text style={styles.btnText}>
          Appuyer ici
        </Text>
      </TouchableOpacity>
    </View>
  )
}`}</CodeBlock>
            </div>
            <div className="flex flex-col items-center gap-4">
              <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Structure de l'écran</p>
              <div className="rounded-xl p-3 w-full" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <AnatomieEcran />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exemple 2 : navigation */}
      <div className="max-w-5xl mx-auto mb-20">
        <div className="text-center mb-8">
          <span className="brand-badge brand-badge-gold mb-3 inline-block">🧭 Exemple concret — Navigation</span>
          <h2 className="text-2xl font-bold" style={{ color: 'var(--brand-white)' }}>
            Naviguer entre plusieurs écrans
          </h2>
        </div>
        <div className="brand-card p-6 md:p-8">
          <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--brand-white)' }}>Objectif :</strong> créer une app avec
            3 écrans — Login, Accueil et Détail — et naviguer entre eux avec React Navigation.
          </p>
          <div className="grid md:grid-cols-2 gap-6 items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>La configuration de navigation</p>
              <CodeBlock>{`import { NavigationContainer }
  from '@react-navigation/native'
import { createStackNavigator }
  from '@react-navigation/stack'

const Stack = createStackNavigator()

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}`}</CodeBlock>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'var(--text-muted)' }}>Flux de navigation</p>
              <div className="rounded-xl p-4" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <NavigationFlow />
              </div>
              <p className="text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
                Chaque écran est un composant React. La navigation gère l'historique,
                les animations de transition et le bouton retour automatiquement.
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
            { n: '1', t: 'Cours théorique', d: 'Concept expliqué avec exemples visuels et vidéo replay de la séance.' },
            { n: '2', t: 'Exercices guidés', d: 'QCM et exercices de complétion de code pour ancrer la notion.' },
            { n: '3', t: 'Mini-projet', d: 'Tu construis un écran ou une feature réelle de A à Z.' },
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
            { icon: '⚛️', name: 'React Native' },
            { icon: '📦', name: 'Expo' },
            { icon: '🧭', name: 'React Navigation' },
            { icon: '⚡', name: 'JavaScript ES6+' },
            { icon: '🗄️', name: 'AsyncStorage' },
            { icon: '🌐', name: 'API REST' },
            { icon: '🤖', name: 'Android Studio' },
            { icon: '🍎', name: 'Xcode (iOS)' },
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
          { icon: '📱', label: 'Sur ton téléphone', text: 'Tu testes chaque app sur ton vrai device via Expo Go' },
          { icon: '👨‍🏫', label: 'Suivi personnalisé', text: 'Code corrigé et commenté par le prof' },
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
            Commencer Développement Mobile →
          </motion.button>
        </Link>
        <p className="mt-4 text-sm">
          <Link href="/formations" style={{ color: 'var(--brand-cyan)' }}>← Voir toutes nos formations</Link>
        </p>
      </div>

    </div>
  )
}
