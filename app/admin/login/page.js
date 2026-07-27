'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAppData } from '../../hooks/AppDataContext.jsx';

export default function LoginPage() {
  const router = useRouter();
  const { login, auth } = useAppData();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (auth) {
    if (typeof window !== 'undefined') router.push('/admin');
    return null;
  }

  const submit = (e) => {
    e.preventDefault();
    if (login(password)) {
      router.push('/admin');
    } else {
      setError('Mot de passe incorrect.');
    }
  };

  return (
    <section
      style={{
        minHeight: 'calc(100vh - 200px)',
        display: 'flex',
        alignItems: 'center',
        background: 'var(--color-bg-secondary)',
        padding: '3rem 0'
      }}
    >
      <div className="container-x" style={{ maxWidth: 440 }}>
        <div className="card fade-in" style={{ padding: '2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div
              style={{
                width: 72, height: 72, borderRadius: '50%',
                background: 'var(--gradient-gold)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontSize: 30, marginBottom: '1rem',
                boxShadow: 'var(--shadow-md)'
              }}
            >
              <i className="fa-solid fa-lock" />
            </div>
            <h1 style={{ color: 'var(--color-gold)', fontSize: '1.75rem' }}>Espace Admin</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.4rem', fontSize: '0.9rem' }}>
              Connectez-vous pour gérer le contenu de l'église.
            </p>
          </div>
          <form onSubmit={submit}>
            <div className="form-group">
              <label><i className="fa-solid fa-key" /> Mot de passe</label>
              <input
                type="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                placeholder="admin123"
                autoFocus
                required
              />
            </div>
            {error && (
              <div style={{ background: 'rgba(231,76,60,0.1)', color: 'var(--color-error)', padding: '0.6rem 0.85rem', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', fontSize: '0.9rem' }}>
                <i className="fa-solid fa-circle-exclamation" /> {error}
              </div>
            )}
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <i className="fa-solid fa-right-to-bracket" /> Se connecter
            </button>
            <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              <Link href="/" style={{ color: 'var(--color-gold)' }}>
                <i className="fa-solid fa-arrow-left" /> Retour à l'accueil
              </Link>
            </p>
            <p style={{ textAlign: 'center', marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
              Mot de passe par défaut : <code style={{ background: 'var(--color-bg-tertiary)', padding: '0.1rem 0.4rem', borderRadius: 4 }}>admin123</code>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
