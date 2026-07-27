'use client';

import { useState, useMemo } from 'react';
import { useAppData } from '../hooks/AppDataContext.jsx';
import MemberCard from '../components/membres/MemberCard';
import QuizCard from '../components/quiz/QuizCard';

const ROLES = ['Tous', 'Pasteur', 'Diacre', 'Responsable', 'Animateur', 'Membre'];

export default function MembresPage() {
  const { members, quizzes } = useAppData();
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('Tous');
  const [activeMember, setActiveMember] = useState(members[0]?.id || 1);

  const filteredMembers = useMemo(() => {
    return members.filter((m) => {
      const matchSearch = m.nom.toLowerCase().includes(search.toLowerCase()) ||
        m.email.toLowerCase().includes(search.toLowerCase());
      const matchRole = role === 'Tous' || m.role === role;
      return matchSearch && matchRole;
    });
  }, [members, search, role]);

  return (
    <>
      <section
        style={{
          background: 'linear-gradient(rgba(30,42,47,0.7), rgba(30,42,47,0.7)), var(--gradient-gold)',
          color: '#fff',
          padding: '4rem 0 3rem',
          textAlign: 'center'
        }}
      >
        <div className="container-x">
          <h1 style={{ color: '#fff' }}>Membres & Quiz</h1>
          <p style={{ opacity: 0.95, marginTop: '0.5rem' }}>
            Découvrez notre communauté et testez vos connaissances bibliques.
          </p>
        </div>
      </section>

      {/* SECTION MEMBRES */}
      <section className="section">
        <div className="container-x">
          <h2 className="section-title">Nos membres</h2>
          <div className="gold-divider" />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '0.75rem',
              marginBottom: '1.5rem'
            }}
          >
            <div className="form-group" style={{ margin: 0 }}>
              <input
                type="text"
                placeholder="🔍 Rechercher par nom ou email…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ width: '100%' }}
              />
            </div>
            <select value={role} onChange={(e) => setRole(e.target.value)} style={{ width: '100%', padding: '0.65rem 0.85rem', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
              {ROLES.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          {filteredMembers.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', padding: '2rem 0' }}>
              Aucun membre trouvé.
            </p>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1.25rem'
              }}
            >
              {filteredMembers.map((m) => (
                <MemberCard key={m.id} member={m} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION QUIZ */}
      <section className="section bg-cream">
        <div className="container-x">
          <h2 className="section-title">Quiz disponibles</h2>
          <div className="gold-divider" />
          <p className="section-subtitle">Choisissez un quiz pour le compléter. Vous devez être connecté en tant que membre.</p>

          <div className="form-group" style={{ maxWidth: 360, margin: '0 auto 2rem' }}>
            <label>Quiz en tant que :</label>
            <select value={activeMember} onChange={(e) => setActiveMember(Number(e.target.value))} style={{ width: '100%', padding: '0.65rem 0.85rem', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
              {members.map((m) => (
                <option key={m.id} value={m.id}>{m.nom} ({m.role})</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
            {quizzes.map((q) => (
              <QuizCard key={q.id} quiz={q} memberId={activeMember} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
