'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAppData } from '../../hooks/AppDataContext.jsx';
import { formatDate, formatPercent } from '../../utils/quizHelpers';

// Couleurs par rôle
const ROLE_COLORS = {
  Pasteur: '#b8860b',
  Diacre: '#c9a03d',
  Animateur: '#d4a33a',
  Responsable: '#e9c46a',
  Membre: '#3e2c22'
};

export default function MembresPage() {
  const router = useRouter();
  const { members, quizzes, scores, auth, user, logout } = useAppData();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedMemberId, setSelectedMemberId] = useState(null);
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState('Tous');

  // Vérifier l'authentification
  useEffect(() => {
    if (!auth) {
      router.push('/admin/login');
    }
  }, [auth, router]);

  useEffect(() => {
    if (members.length > 0 && !selectedMemberId) {
      const memberUser = members.find(m => m.email === `${user?.username}@eglise.com`) || members[0];
      if (memberUser) setSelectedMemberId(memberUser.id);
    }
  }, [members, user]);

  // Si non authentifié
  if (!auth) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: 'calc(100vh - 200px)',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        <i className="fa-solid fa-spinner fa-spin" style={{ fontSize: 32, color: 'var(--color-gold)' }} />
        <p style={{ color: 'var(--color-text-secondary)' }}>Redirection vers la page de connexion...</p>
        <Link href="/admin/login" className="btn btn-primary">
          <i className="fa-solid fa-right-to-bracket" /> Se connecter
        </Link>
      </div>
    );
  }

  const currentMember = members.find(m => m.id === selectedMemberId);
  const memberScores = scores.filter(s => s.membre_id === selectedMemberId);
  const completedQuizIds = memberScores.map(s => s.quiz_id);

  const stats = {
    totalQuiz: memberScores.length,
    avgScore: memberScores.length 
      ? Math.round(memberScores.reduce((acc, s) => acc + (s.score / s.total) * 100, 0) / memberScores.length)
      : 0,
    bestScore: memberScores.length 
      ? Math.max(...memberScores.map(s => Math.round((s.score / s.total) * 100)))
      : 0,
    totalPoints: memberScores.reduce((acc, s) => acc + (s.score || 0), 0)
  };

  const availableQuizzes = quizzes.filter(q => !completedQuizIds.includes(q.id));

  const filteredMembers = members.filter(m => {
    const matchSearch = m.nom.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = filterRole === 'Tous' || m.role === filterRole;
    return matchSearch && matchRole;
  });

  const switchMember = (id) => {
    setSelectedMemberId(id);
    setActiveTab('dashboard');
  };

  const getInitials = (nom) => {
    return nom.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  };

  const getColor = (role) => ROLE_COLORS[role] || '#b8860b';

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  // ==================== RENDU DASHBOARD ====================
  const renderDashboard = () => {
    if (!currentMember) {
      return (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <p>Sélectionnez un membre pour voir son tableau de bord.</p>
        </div>
      );
    }

    const initials = getInitials(currentMember.nom);
    const color = getColor(currentMember.role);

    return (
      <div>
        <div className="card fade-in" style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${color}, #d4a33a)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: 30,
                fontWeight: 700,
                fontFamily: 'var(--font-serif)',
                boxShadow: 'var(--shadow-md)',
                flexShrink: 0
              }}
            >
              {initials}
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{ color: 'var(--color-gold)', marginBottom: '0.2rem' }}>
                {currentMember.nom}
              </h2>
              <span className="badge badge-gold" style={{ marginBottom: '0.5rem', display: 'inline-block' }}>
                {currentMember.role}
              </span>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                <i className="fa-regular fa-envelope" style={{ color: 'var(--color-gold)' }} /> {currentMember.email}
              </p>
            </div>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem',
          marginBottom: '1.5rem'
        }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, color: 'var(--color-gold)', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
              {stats.totalQuiz}
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>Quiz complétés</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, color: 'var(--color-success)', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
              {stats.avgScore}%
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>Moyenne générale</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, color: 'var(--color-warning)', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
              {stats.bestScore}%
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>Meilleur score</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, color: 'var(--color-gold-medium)', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
              {quizzes.length}
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>Quiz disponibles</p>
          </div>
        </div>

        {memberScores.length > 0 && (
          <div>
            <h3 style={{ color: 'var(--color-gold)', fontSize: '1.2rem', marginBottom: '1rem' }}>
              <i className="fa-solid fa-clock-rotate-left" /> Derniers quiz
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
              {memberScores
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .slice(0, 3)
                .map(s => {
                  const q = quizzes.find(x => x.id === s.quiz_id);
                  const pct = formatPercent(s.score, s.total);
                  return (
                    <div key={s.id} className="card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                        <h4 style={{ color: 'var(--color-gold)', fontSize: '1rem' }}>{q ? q.titre : 'Quiz'}</h4>
                        <span className={`badge ${pct >= 70 ? 'badge-success' : pct >= 50 ? 'badge-warning' : 'badge-error'}`}>
                          {pct}%
                        </span>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                        Score : {s.score}/{s.total}
                      </p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                        <i className="fa-regular fa-calendar" /> {formatDate(s.date)}
                      </p>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </div>
    );
  };

  // ==================== RENDU PROFIL ====================
  const renderProfil = () => {
    if (!currentMember) {
      return (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <p>Sélectionnez un membre pour voir son profil.</p>
        </div>
      );
    }

    const initials = getInitials(currentMember.nom);
    const color = getColor(currentMember.role);

    return (
      <div>
        <div className="card fade-in" style={{ maxWidth: 700, margin: '0 auto' }}>
          {/* En-tête avec photo */}
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div
              style={{
                width: 120,
                height: 120,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${color}, #d4a33a)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: 48,
                fontWeight: 700,
                fontFamily: 'var(--font-serif)',
                margin: '0 auto',
                boxShadow: 'var(--shadow-md)'
              }}
            >
              {initials}
            </div>
            <h2 style={{ color: 'var(--color-gold)', marginTop: '0.5rem' }}>{currentMember.nom}</h2>
            <span className="badge badge-gold" style={{ fontSize: '0.9rem', padding: '0.3rem 1rem' }}>
              {currentMember.role}
            </span>
          </div>

          {/* Informations personnelles */}
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>
                <i className="fa-regular fa-envelope" style={{ color: 'var(--color-gold)' }} /> Email
              </label>
              <p style={{ fontSize: '1.05rem' }}>{currentMember.email}</p>
            </div>
            {currentMember.telephone && (
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>
                  <i className="fa-solid fa-phone" style={{ color: 'var(--color-gold)' }} /> Téléphone
                </label>
                <p style={{ fontSize: '1.05rem' }}>{currentMember.telephone}</p>
              </div>
            )}
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>
                <i className="fa-solid fa-calendar-plus" style={{ color: 'var(--color-gold)' }} /> Date d'inscription
              </label>
              <p style={{ fontSize: '1.05rem' }}>{formatDate(currentMember.date_inscription)}</p>
            </div>
            {currentMember.bio && (
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>
                  <i className="fa-solid fa-quote-left" style={{ color: 'var(--color-gold)' }} /> Bio
                </label>
                <p style={{ fontStyle: 'italic', fontSize: '1.05rem' }}>« {currentMember.bio} »</p>
              </div>
            )}
          </div>

          {/* Statistiques du profil */}
          <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
            <h4 style={{ color: 'var(--color-gold)', marginBottom: '1rem' }}>
              <i className="fa-solid fa-chart-simple" /> Statistiques
            </h4>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
              gap: '0.75rem'
            }}>
              <div style={{ textAlign: 'center', padding: '0.5rem', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: 24, color: 'var(--color-gold)', fontWeight: 700 }}>{stats.totalQuiz}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>Quiz</div>
              </div>
              <div style={{ textAlign: 'center', padding: '0.5rem', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: 24, color: 'var(--color-success)', fontWeight: 700 }}>{stats.avgScore}%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>Moyenne</div>
              </div>
              <div style={{ textAlign: 'center', padding: '0.5rem', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: 24, color: 'var(--color-warning)', fontWeight: 700 }}>{stats.bestScore}%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>Meilleur</div>
              </div>
              <div style={{ textAlign: 'center', padding: '0.5rem', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: 24, color: 'var(--color-gold-medium)', fontWeight: 700 }}>{stats.totalPoints}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>Points</div>
              </div>
            </div>
          </div>

          {/* Historique des quiz dans le profil */}
          <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)' }}>
            <h4 style={{ color: 'var(--color-gold)', marginBottom: '1rem' }}>
              <i className="fa-solid fa-clock-rotate-left" /> Historique des quiz
            </h4>
            {memberScores.length === 0 ? (
              <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', padding: '0.5rem 0' }}>
                Aucun quiz complété
              </p>
            ) : (
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                {memberScores
                  .sort((a, b) => new Date(b.date) - new Date(a.date))
                  .slice(0, 5)
                  .map(s => {
                    const q = quizzes.find(x => x.id === s.quiz_id);
                    const pct = formatPercent(s.score, s.total);
                    return (
                      <div key={s.id} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.5rem 0.75rem',
                        background: 'var(--color-bg-tertiary)',
                        borderRadius: 'var(--radius-sm)',
                        flexWrap: 'wrap',
                        gap: '0.5rem'
                      }}>
                        <div>
                          <strong style={{ fontSize: '0.9rem', color: 'var(--color-gold)' }}>
                            {q ? q.titre : `Quiz #${s.quiz_id}`}
                          </strong>
                          <p style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>
                            {formatDate(s.date)}
                          </p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ fontSize: '0.85rem' }}>{s.score}/{s.total}</span>
                          <span className={`badge ${pct >= 70 ? 'badge-success' : pct >= 50 ? 'badge-warning' : 'badge-error'}`}>
                            {pct}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ==================== RENDU QUIZ ====================
  const renderQuiz = () => {
    if (!currentMember) {
      return (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <p>Sélectionnez un membre pour voir les quiz.</p>
        </div>
      );
    }

    return (
      <div>
        <h3 style={{ color: 'var(--color-gold)', fontSize: '1.2rem', marginBottom: '0.5rem' }}>
          <i className="fa-solid fa-circle-play" /> Quiz disponibles
        </h3>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
          {availableQuizzes.length} quiz à compléter
        </p>

        {availableQuizzes.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
            <i className="fa-solid fa-check-circle" style={{ fontSize: 32, color: 'var(--color-success)' }} />
            <p style={{ marginTop: '0.5rem' }}>Tous les quiz sont complétés !</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
            {availableQuizzes.map(q => {
              const qScores = scores.filter(s => s.quiz_id === q.id);
              const qAvg = qScores.length
                ? Math.round(qScores.reduce((acc, s) => acc + (s.score / s.total) * 100, 0) / qScores.length)
                : 0;
              const isCompleted = completedQuizIds.includes(q.id);

              return (
                <div key={q.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                  <h4 style={{ color: 'var(--color-gold)', marginBottom: '0.3rem' }}>{q.titre}</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', flex: 1 }}>{q.description}</p>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
                    <span className="badge badge-gold">{q.questions.length} questions</span>
                    <span className="badge badge-success" style={{ marginLeft: '0.3rem' }}>{qScores.length} réponses</span>
                  </div>
                  <div style={{ marginTop: '0.85rem' }}>
                    {isCompleted ? (
                      <span className="badge badge-success" style={{ display: 'inline-block', width: '100%', textAlign: 'center' }}>
                        <i className="fa-solid fa-check" /> Complété
                      </span>
                    ) : (
                      <button
                        className="btn btn-primary"
                        style={{ width: '100%', padding: '0.5rem' }}
                        onClick={() => window.location.href = `/membres/quiz/${q.id}`}
                      >
                        <i className="fa-solid fa-play" /> Répondre au quiz
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {memberScores.length > 0 && (
          <div style={{ marginTop: '2rem' }}>
            <h3 style={{ color: 'var(--color-gold)', fontSize: '1.2rem', marginBottom: '1rem' }}>
              <i className="fa-solid fa-list-check" /> Historique complet
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
              {memberScores
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .map(s => {
                  const q = quizzes.find(x => x.id === s.quiz_id);
                  const pct = formatPercent(s.score, s.total);
                  return (
                    <div key={s.id} className="card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                        <h4 style={{ color: 'var(--color-gold)', fontSize: '1rem' }}>{q ? q.titre : `Quiz #${s.quiz_id}`}</h4>
                        <span className={`badge ${pct >= 70 ? 'badge-success' : pct >= 50 ? 'badge-warning' : 'badge-error'}`}>
                          {pct}%
                        </span>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                        {s.score}/{s.total}
                      </p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                        <i className="fa-regular fa-calendar" /> {formatDate(s.date)}
                      </p>
                      <div style={{ marginTop: '0.5rem', height: 6, background: 'var(--color-border)', borderRadius: 999, overflow: 'hidden' }}>
                        <div style={{
                          width: `${pct}%`,
                          height: '100%',
                          background: pct >= 70 ? 'var(--color-success)' : pct >= 50 ? 'var(--color-warning)' : 'var(--color-error)',
                          transition: 'width 0.5s ease'
                        }} />
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </div>
    );
  };

  // ==================== RENDU PRINCIPAL ====================
  return (
    <>
      <section style={{
        background: 'linear-gradient(rgba(30,42,47,0.7), rgba(30,42,47,0.7)), var(--gradient-gold)',
        color: '#fff',
        padding: '2rem 0 1.5rem',
        textAlign: 'center'
      }}>
        <div className="container-x">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h1 style={{ color: '#fff', fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)' }}>
                <i className="fa-solid fa-people-group" /> Espace Membres
              </h1>
              <p style={{ opacity: 0.95, marginTop: '0.3rem', fontSize: '0.95rem' }}>
                Bienvenue {user?.username === 'membre' ? 'Membre' : user?.username} !
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="btn btn-outline"
              style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.5)', padding: '0.5rem 1.25rem' }}
            >
              <i className="fa-solid fa-right-from-bracket" /> Déconnexion
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          {/* Sélecteur de membre + recherche */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '1rem',
            marginBottom: '1.5rem',
            alignItems: 'end'
          }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
                <i className="fa-solid fa-user" /> Membre
              </label>
              <select
                value={selectedMemberId || ''}
                onChange={(e) => switchMember(Number(e.target.value))}
                style={{ width: '100%', padding: '0.65rem 0.85rem', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
              >
                {members.map(m => (
                  <option key={m.id} value={m.id}>{m.nom} ({m.role})</option>
                ))}
              </select>
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
                <i className="fa-solid fa-magnifying-glass" /> Rechercher
              </label>
              <input
                type="text"
                placeholder="Nom ou email…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ width: '100%', padding: '0.65rem 0.85rem', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
              />
            </div>
            <div className="form-group" style={{ margin: 0 }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
                <i className="fa-solid fa-filter" /> Rôle
              </label>
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                style={{ width: '100%', padding: '0.65rem 0.85rem', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}
              >
                <option value="Tous">Tous</option>
                <option value="Pasteur">Pasteur</option>
                <option value="Diacre">Diacre</option>
                <option value="Responsable">Responsable</option>
                <option value="Animateur">Animateur</option>
                <option value="Membre">Membre</option>
              </select>
            </div>
          </div>

          {/* Onglets */}
          <div style={{
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap',
            marginBottom: '1.5rem',
            borderBottom: '2px solid var(--color-border)',
            paddingBottom: '0.5rem'
          }}>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`btn ${activeTab === 'dashboard' ? 'btn-primary' : 'btn-ghost'}`}
              style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
            >
              <i className="fa-solid fa-gauge-high" /> Tableau de bord
            </button>
            <button
              onClick={() => setActiveTab('profil')}
              className={`btn ${activeTab === 'profil' ? 'btn-primary' : 'btn-ghost'}`}
              style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
            >
              <i className="fa-solid fa-user" /> Profil
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`btn ${activeTab === 'quiz' ? 'btn-primary' : 'btn-ghost'}`}
              style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
            >
              <i className="fa-solid fa-circle-question" /> Quiz
            </button>
          </div>

          {/* Contenu des onglets */}
          <div className="fade-in">
            {activeTab === 'dashboard' && renderDashboard()}
            {activeTab === 'profil' && renderProfil()}
            {activeTab === 'quiz' && renderQuiz()}
          </div>

          {/* Liste des membres */}
          <div style={{ marginTop: '3rem' }}>
            <h3 style={{ color: 'var(--color-gold)', fontSize: '1.2rem', marginBottom: '1rem' }}>
              <i className="fa-solid fa-users" /> Tous les membres
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
              {filteredMembers.map(m => {
                const isActive = m.id === selectedMemberId;
                return (
                  <button
                    key={m.id}
                    onClick={() => switchMember(m.id)}
                    style={{
                      padding: '0.5rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      border: isActive ? '2px solid var(--color-gold)' : '1px solid var(--color-border)',
                      background: isActive ? 'var(--color-bg-tertiary)' : 'transparent',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.3s'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontWeight: 500 }}>{m.nom}</span>
                      <span className="badge badge-gold" style={{ fontSize: '0.6rem' }}>{m.role}</span>
                      {isActive && <i className="fa-solid fa-check" style={{ color: 'var(--color-gold)', marginLeft: 'auto' }} />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}