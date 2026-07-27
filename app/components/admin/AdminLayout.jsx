'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppData } from '../../hooks/AppDataContext.jsx';

const TABS = [
  { href: '/admin', label: 'Tableau de bord', icon: 'fa-gauge-high', exact: true },
  { href: '/admin/evenements', label: 'Événements', icon: 'fa-calendar-days' },
  { href: '/admin/membres', label: 'Membres', icon: 'fa-people-group' },
  { href: '/admin/quiz', label: 'Quiz', icon: 'fa-circle-question' }
];

export default function AdminLayout({ children, title, subtitle, action }) {
  const { auth, logout } = useAppData();
  const pathname = usePathname();

  return (
    <section style={{ background: 'var(--color-bg-secondary)', minHeight: 'calc(100vh - 200px)', padding: '2rem 0 4rem' }}>
      <div className="container-x">
        {/* Header admin */}
        <div
          style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem'
          }}
        >
          <div>
            <h1 style={{ color: 'var(--color-gold)', fontSize: '2rem' }}>
              <i className="fa-solid fa-shield-halved" /> {title}
            </h1>
            {subtitle && <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.3rem' }}>{subtitle}</p>}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {action}
            {auth && (
              <button onClick={logout} className="btn btn-outline" style={{ borderColor: 'var(--color-error)', color: 'var(--color-error)' }}>
                <i className="fa-solid fa-right-from-bracket" /> Déconnexion
              </button>
            )}
          </div>
        </div>

        {/* Onglets */}
        <div
          style={{
            display: 'flex', gap: '0.5rem', flexWrap: 'wrap',
            background: '#fff', padding: '0.4rem', borderRadius: 'var(--radius-md)',
            border: '1px solid var(--color-border)', marginBottom: '1.5rem'
          }}
        >
          {TABS.map((t) => {
            const active = t.exact ? pathname === t.href : pathname.startsWith(t.href);
            return (
              <Link
                key={t.href}
                href={t.href}
                style={{
                  padding: '0.6rem 1rem', borderRadius: 'var(--radius-sm)',
                  background: active ? 'var(--gradient-gold)' : 'transparent',
                  color: active ? '#fff' : 'var(--color-text)',
                  fontWeight: 500, fontSize: '0.9rem',
                  transition: 'all 0.2s ease'
                }}
              >
                <i className={`fa-solid ${t.icon}`} /> {t.label}
              </Link>
            );
          })}
        </div>

        {children}
      </div>
    </section>
  );
}
