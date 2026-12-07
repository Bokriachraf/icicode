'use client';
import { useEffect } from 'react';

/**
 * Récupère le résumé de diagnostic ScopeArk placé dans l'adresse (#d=...) et le range
 * dans sessionStorage, puis retire ce fragment de la barre d'adresse.
 * Le fragment (#...) n'est jamais envoyé à un serveur.
 */
export default function ScopeArkCapture() {
  useEffect(() => {
    const m = window.location.hash.match(/^#d=([\w-]+\.[\w-]+\.[\w-]+)$/);
    if (!m) return;
    try {
      sessionStorage.setItem('scopeark_diag', m[1]);
    } catch {}
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }, []);

  return null;
}
