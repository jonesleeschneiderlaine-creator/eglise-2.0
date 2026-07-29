'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAppData } from '../../hooks/AppDataContext.jsx';

export default function LoginPage() {
  const router = useRouter();
  const { login, auth, user } = useAppData();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Si déjà connecté, rediriger selon le rôle
  if (auth) {
    if (typeof window !== 'undefined') {
      if (user?.role === 'admin') {
        router.push('/admin');
      } else if (user?.role === 'membre') {
        router.push('/membres');
      } else {
        router.push('/');
      }
    }
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Appeler login avec username ET password
    const success = login(username, password);

    if (success) {
      // Rediriger selon le rôle
      const currentUser = { username, password: password };
      if (username === 'admin') {
        router.push('/admin');
      } else if (username === 'membre') {
        router.push('/membres');
      } else {
        router.push('/');
      }
    } else {
      setError('Nom d\'utilisateur ou mot de passe incorrect.');
      setPassword('');
      setLoading(false);
    }
  };

  return (
    <section
      style={{
        minHeight: 'calc(100vh - 200px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-bg-secondary)',
        padding: '3rem 1rem'
      }}
    >
      <div className="card fade-in" style={{ maxWidth: 420, width: '100%', padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              background: 'var(--gradient-gold)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: 30,
              marginBottom: '1rem',
              boxShadow: 'var(--shadow-md)'
            }}
          >
            <i className="fa-solid fa-lock" />
          </div>
          <h1 style={{ color: 'var(--color-gold)', fontSize: '1.75rem', marginBottom: '0.3rem' }}>
            Connexion
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Espace administrateur et membres
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <i className="fa-solid fa-user" style={{ color: 'var(--color-gold)' }} />
              Nom d'utilisateur
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError('');
              }}
              placeholder="admin ou membre"
              autoFocus
              required
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                border: '1.5px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '1rem',
                transition: 'border-color 0.3s'
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = 'var(--color-gold)'}
              onBlur={(e) => e.currentTarget.style.borderColor = 'var(--color-border)'}
            />
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <i className="fa-solid fa-key" style={{ color: 'var(--color-gold)' }} />
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder="••••••••"
              required
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                border: '1.5px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '1rem',
                transition: 'border-color 0.3s'
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = 'var(--color-gold)'}
              onBlur={(e) => e.currentTarget.style.borderColor = 'var(--color-border)'}
            />
          </div>

          {error && (
            <div
              style={{
                background: 'rgba(231, 76, 60, 0.1)',
                color: 'var(--color-error)',
                padding: '0.75rem',
                borderRadius: 'var(--radius-sm)',
                marginBottom: '1rem',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <i className="fa-solid fa-circle-exclamation" />
              {error}
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{
              width: '100%',
              padding: '0.85rem',
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? (
              <i className="fa-solid fa-spinner fa-spin" />
            ) : (
              <i className="fa-solid fa-right-to-bracket" />
            )}
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>

          <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
            <Link
              href="/"
              style={{
                color: 'var(--color-gold)',
                textDecoration: 'none',
                fontSize: '0.9rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <i className="fa-solid fa-arrow-left" /> Retour à l'accueil
            </Link>
          </div>

          <div
            style={{
              marginTop: '1.5rem',
              paddingTop: '1rem',
              borderTop: '1px solid var(--color-border)',
              textAlign: 'center',
              fontSize: '0.8rem',
              color: 'var(--color-text-secondary)'
            }}
          >
            <p style={{ marginBottom: '0.25rem' }}>
              <strong>Identifiants par défaut :</strong>
            </p>
            <p>
              Admin : <code style={{ background: 'var(--color-bg-tertiary)', padding: '0.1rem 0.5rem', borderRadius: '4px' }}>admin / eglise123!</code>
            </p>
            <p>
              Membre : <code style={{ background: 'var(--color-bg-tertiary)', padding: '0.1rem 0.5rem', borderRadius: '4px' }}>membre / membre123!</code>
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}