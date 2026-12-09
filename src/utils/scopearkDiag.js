// Résumé de diagnostic ScopeArk mémorisé dans le navigateur (sessionStorage) après l'arrivée
// via « Continuer avec Codalog ». La signature n'est PAS vérifiée ici (c'est le backend
// qui le fait) : cette lecture ne sert qu'à afficher un récapitulatif à l'écran.
const KEY = 'scopeark_diag'

export function lireDiagnosticLocal() {
  try {
    const token = sessionStorage.getItem(KEY)
    if (!token) return null

    const b64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
    const p = JSON.parse(new TextDecoder().decode(bytes))

    if (p.iss !== 'scopeark') return null
    if (p.exp && p.exp * 1000 < Date.now()) {
      sessionStorage.removeItem(KEY)
      return null
    }
    return { token, age: p.age, level: p.level, pct: p.pct, country: p.country }
  } catch {
    return null
  }
}

export function effacerDiagnosticLocal() {
  try {
    sessionStorage.removeItem(KEY)
  } catch {}
}
