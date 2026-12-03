'use client';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useRouter, useSearchParams } from 'next/navigation';
import { USER_SIGNIN_SUCCESS } from '../../../redux/constants/userConstants';
import Loader from '../../../components/Loader';

const SSO = process.env.NEXT_PUBLIC_SSO_URL;

// Décode la charge utile du JWT (base64url + UTF-8) : conserve les accents et
// l'arabe dans les noms (l'ancien atob() seul les abîmait).
function decodePayload(token) {
  const b64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

export default function AuthCallback() {
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const signIn = (token) => {
      const payload = decodePayload(token);

      const userInfo = {
        _id: payload._id,
        name: payload.name,
        email: payload.email,
        isAdmin: payload.isAdmin,
        role: payload.role,
        roles: payload.roles,
        isInscriptionComplete: payload.isInscriptionComplete || false,
        niveauId: payload.niveauId || null,
        token,
      };

      dispatch({ type: USER_SIGNIN_SUCCESS, payload: userInfo });
      localStorage.setItem('userInfo', JSON.stringify(userInfo));

      router.push('/dashboard');
    };

    const code = searchParams.get('code');
    const token = searchParams.get('token');
    const platform = searchParams.get('platform');

    // Nouveau mode : code à usage unique échangé contre le jeton (le jeton n'apparaît
    // jamais dans l'URL). Activé côté auth-service via OAUTH_CODE_FLOW_PLATFORMS.
    if (code) {
      // Retire le code de l'URL affichée par le navigateur
      window.history.replaceState(null, '', window.location.pathname);
      fetch(`${SSO}/api/auth/exchange`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      })
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error('exchange'))))
        .then((data) => signIn(data.token))
        .catch(() => router.push('/signin'));
      return;
    }

    // Mode historique : ?token=... (inchangé)
    if (!token) {
      router.push('/signin');
      return;
    }

    if (platform === 'kickoora') {
      window.location.href = `http://localhost:3001/auth/callback?token=${token}&platform=kickoora`;
      return;
    }

    signIn(token);
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Loader />
    </div>
  );
}
