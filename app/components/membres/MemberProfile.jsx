'use client';

import { useAppData } from '../../hooks/AppDataContext.jsx';
import { formatDate, formatPercent } from '../../utils/quizHelpers';

const ROLE_COLOR = {
  Pasteur: '#b8860b',
  Diacre: '#c9a03d',
  Animateur: '#d4a33a',
  Responsable: '#e9c46a',
  Membre: '#3e2c22'
};

export default function MemberProfile({ memberId }) {
  const { members, quizzes, scores } = useAppData();
  const member = members.find((m) => m.id === Number(memberId));

  if (!member) {
    return (
      <div className="container-x section" style={{ textAlign: 'center' }}>
        <h2>Membre introuvable</h2>
        <a href="/membres" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          <i className="fa-solid fa-arrow-left" /> Retour à la liste
        </a>
      </div>
    );
  }

  const memberScores = scores.filter((s) => s.membre_id === member.id);
  const completed = member.quiz_completed || [];
  const completedQuizzes = quizzes.filter((q) => completed.includes(q.id));
  const avg = memberScores.length
    ? Math.round(memberScores.reduce((acc, s) => acc + (s.score / s.total) * 100, 0) / memberScores.length)
    : 0;
  const best = memberScores.length
    ? Math.max(...memberScores.map((s) => Math.round((s.score / s.total) * 100)))
    : 0;

  const initials = member.nom.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
  const color = ROLE_COLOR[member.role] || '#b8860b';

  return (
    <section className="section">
      <div className="container-x">
        <a href="/membres" className="btn btn-outline" style={{ marginBottom: '1.5rem' }}>
          <i className="fa-solid fa-arrow-left" /> Retour à la liste
        </a>

        {/* EN-TÊTE PROFIL */}
        <div
          className="card fade-in"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(140px, 180px) 1fr',
            gap: '2rem',
            alignItems: 'center',
            marginBottom: '2rem'
          }}
        >
          <div
            style={{
              width: '100%', aspectRatio: '1',
              borderRadius: '50%',
              background: `linear-gradient(135deg, ${color}, #d4a33a)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontSize: 56, fontWeight: 700,
              fontFamily: 'var(--font-serif)', boxShadow: 'var(--shadow-md)'
            }}
          >
            {initials}
          </div>
          <div>
            <h1 style={{ color: 'var(--color-gold)', marginBottom: '0.4rem' }}>{member.nom}</h1>
            <span className="badge badge-gold" style={{ marginBottom: '0.85rem' }}>{member.role}</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
              <p><i className="fa-regular fa-envelope" style={{ color: 'var(--color-gold)' }} /> {member.email}</p>
              {member.telephone && <p><i className="fa-solid fa-phone" style={{ color: 'var(--color-gold)' }} /> {member.telephone}</p>}
              <p><i className="fa-regular fa-calendar" style={{ color: 'var(--color-gold)' }} /> Membre depuis le {formatDate(member.date_inscription)}</p>
            </div>
            {member.bio && (
              <p style={{ marginTop: '0.85rem', fontStyle: 'italic' }}>« {member.bio} »</p>
            )}
          </div>
        </div>

        {/* STATS */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1rem',
            marginBottom: '2rem'
          }}
        >
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 36, color: 'var(--color-gold)', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
              {completedQuizzes.length}
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Quiz complétés</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 36, color: 'var(--color-success)', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
              {avg}%
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Moyenne générale</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 36, color: 'var(--color-warning)', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
              {best}%
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Meilleur score</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 36, color: 'var(--color-gold-medium)', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
              {quizzes.length}
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Quiz disponibles</p>
          </div>
        </div>

        {/* HISTORIQUE */}
        <h2 className="section-title" style={{ fontSize: '1.75rem' }}>Historique des quiz</h2>
        <div className="gold-divider" />

        {memberScores.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', padding: '2rem 0' }}>
            Aucun quiz complété pour le moment.
          </p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1rem' }}>
            {memberScores
              .sort((a, b) => new Date(b.date) - new Date(a.date))
              .map((s) => {
                const q = quizzes.find((x) => x.id === s.quiz_id);
                const pct = formatPercent(s.score, s.total);
                return (
                  <div key={s.id} className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                      <h4 style={{ color: 'var(--color-gold)' }}>{q ? q.titre : `Quiz #${s.quiz_id}`}</h4>
                      <span className={`badge ${pct >= 70 ? 'badge-success' : pct >= 50 ? 'badge-warning' : 'badge-error'}`}>
                        {pct}%
                      </span>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                      Score : <strong>{s.score}/{s.total}</strong>
                    </p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.3rem' }}>
                      <i className="fa-regular fa-calendar" /> {formatDate(s.date)}
                    </p>
                    <div
                      style={{
                        marginTop: '0.6rem',
                        height: 8, background: 'var(--color-border)', borderRadius: 999, overflow: 'hidden'
                      }}
                    >
                      <div
                        style={{
                          width: `${pct}%`, height: '100%',
                          background: pct >= 70 ? 'var(--color-success)' : pct >= 50 ? 'var(--color-warning)' : 'var(--color-error)',
                          transition: 'width 0.5s ease'
                        }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </section>
  );
}
