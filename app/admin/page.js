'use client';

import Link from 'next/link';
import AdminGuard from '../components/admin/AdminGuard';
import AdminLayout from '../components/admin/AdminLayout';
import { useAppData } from '../hooks/AppDataContext.jsx';

const TILES = [
  {
    href: '/admin/evenements',
    icon: 'fa-calendar-days',
    title: 'Événements',
    desc: 'Créer, modifier ou supprimer les événements de l\'église.',
    color: '#b8860b'
  },
  {
    href: '/admin/membres',
    icon: 'fa-people-group',
    title: 'Membres',
    desc: 'Gérer la liste des membres : ajout, édition, export CSV.',
    color: '#c9a03d'
  },
  {
    href: '/admin/quiz',
    icon: 'fa-circle-question',
    title: 'Quiz',
    desc: 'Créer des quiz bibliques et consulter les résultats.',
    color: '#d4a33a'
  },
  {
    href: '/',
    icon: 'fa-globe',
    title: 'Voir le site',
    desc: 'Retourner à la page publique du site.',
    color: '#3e2c22'
  }
];

export default function AdminDashboard() {
  return (
    <AdminGuard>
      <DashboardContent />
    </AdminGuard>
  );
}

function DashboardContent() {
  const { members, events, quizzes, scores } = useAppData();

  const stats = [
    { label: 'Membres', value: members.length, icon: 'fa-user', color: '#b8860b' },
    { label: 'Événements', value: events.length, icon: 'fa-calendar', color: '#c9a03d' },
    { label: 'Quiz', value: quizzes.length, icon: 'fa-circle-question', color: '#d4a33a' },
    { label: 'Réponses', value: scores.length, icon: 'fa-check-double', color: '#27ae60' }
  ];

  return (
    <AdminLayout title="Tableau de bord" subtitle="Vue d'ensemble de l'administration">
      {/* Stats */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem', marginBottom: '2rem'
        }}
      >
        {stats.map((s, i) => (
          <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div
              style={{
                width: 56, height: 56, borderRadius: '50%',
                background: s.color, color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22
              }}
            >
              <i className={`fa-solid ${s.icon}`} />
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--color-gold)', fontFamily: 'var(--font-serif)' }}>
                {s.value}
              </div>
              <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tiles accès rapide */}
      <h2 style={{ color: 'var(--color-gold)', fontSize: '1.4rem', marginBottom: '1rem' }}>Accès rapide</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.25rem'
        }}
      >
        {TILES.map((t) => (
          <Link key={t.href} href={t.href} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div
              style={{
                width: 52, height: 52, borderRadius: 'var(--radius-md)',
                background: t.color, color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, marginBottom: '0.85rem'
              }}
            >
              <i className={`fa-solid ${t.icon}`} />
            </div>
            <h3 style={{ color: 'var(--color-gold)', fontSize: '1.1rem' }}>{t.title}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginTop: '0.4rem' }}>{t.desc}</p>
          </Link>
        ))}
      </div>

      {/* Prochains événements */}
      <h2 style={{ color: 'var(--color-gold)', fontSize: '1.4rem', margin: '2.5rem 0 1rem' }}>Prochains événements</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
        {events
          .filter((e) => new Date(e.date) >= new Date())
          .sort((a, b) => new Date(a.date) - new Date(b.date))
          .slice(0, 3)
          .map((e) => (
            <div key={e.id} className="card">
              <h4 style={{ color: 'var(--color-gold)' }}>{e.titre}</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.3rem' }}>
                <i className="fa-regular fa-calendar" /> {new Date(e.date).toLocaleDateString('fr-FR')} · {e.heure} · {e.lieu}
              </p>
            </div>
          ))}
        {events.filter((e) => new Date(e.date) >= new Date()).length === 0 && (
          <p style={{ color: 'var(--color-text-secondary)' }}>Aucun événement à venir.</p>
        )}
      </div>
    </AdminLayout>
  );
}
