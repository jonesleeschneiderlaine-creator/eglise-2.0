'use client';

import { useState } from 'react';
import AdminGuard from '../../components/admin/AdminGuard';
import AdminLayout from '../../components/admin/AdminLayout';
import QuestionBuilder from '../../components/quiz/QuestionBuilder';
import { useAppData } from '../../hooks/AppDataContext.jsx';
import { formatDate, formatPercent } from '../../utils/quizHelpers';

function newQuestion(id) {
  return {
    id,
    question: '',
    type: 'unique',
    options: ['', ''],
    reponse_correcte: []
  };
}

const EMPTY_QUIZ = {
  titre: '',
  description: '',
  date_creation: new Date().toISOString().slice(0, 10),
  date_limite: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
  questions: [newQuestion(1)]
};

export default function QuizAdmin() {
  return (
    <AdminGuard>
      <QuizContent />
    </AdminGuard>
  );
}

function QuizContent() {
  const { quizzes, addQuiz, updateQuiz, deleteQuiz, scores, members } = useAppData();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_QUIZ);
  const [showForm, setShowForm] = useState(false);
  const [viewing, setViewing] = useState(null);

  const startNew = () => {
    setEditing(null);
    setForm(EMPTY_QUIZ);
    setShowForm(true);
  };

  const startEdit = (q) => {
    setEditing(q.id);
    setForm(JSON.parse(JSON.stringify(q)));
    setShowForm(true);
  };

  const cancel = () => {
    setShowForm(false);
    setEditing(null);
    setForm(EMPTY_QUIZ);
  };

  const submit = (e) => {
    e.preventDefault();
    if (form.questions.length === 0) {
      alert('Ajoutez au moins une question.');
      return;
    }
    if (form.questions.some((q) => !q.question || q.options.some((o) => !o) || q.reponse_correcte.length === 0)) {
      alert('Toutes les questions doivent avoir un énoncé, des options remplies et au moins une bonne réponse.');
      return;
    }
    if (editing) updateQuiz(editing, form);
    else addQuiz(form);
    cancel();
  };

  const remove = (id) => {
    if (confirm('Supprimer ce quiz ? Cette action supprimera aussi les notes associées.')) deleteQuiz(id);
  };

  const addQuestion = () => {
    const nextId = Math.max(0, ...form.questions.map((q) => q.id)) + 1;
    setForm({ ...form, questions: [...form.questions, newQuestion(nextId)] });
  };

  const updateQuestion = (i, q) => {
    const newQs = [...form.questions];
    newQs[i] = q;
    setForm({ ...form, questions: newQs });
  };

  const removeQuestion = (i) => {
    setForm({ ...form, questions: form.questions.filter((_, idx) => idx !== i) });
  };

  const quizScores = viewing ? scores.filter((s) => s.quiz_id === viewing) : [];
  const quizInfo = viewing ? quizzes.find((q) => q.id === viewing) : null;
  const avg = quizScores.length
    ? Math.round(quizScores.reduce((acc, s) => acc + (s.score / s.total) * 100, 0) / quizScores.length)
    : 0;

  return (
    <AdminLayout
      title="Gestion des quiz"
      subtitle="Créez des quiz bibliques, ajoutez des questions, consultez les résultats."
      action={
        <button onClick={startNew} className="btn btn-primary">
          <i className="fa-solid fa-plus" /> Nouveau quiz
        </button>
      }
    >
      {showForm && (
        <div className="card fade-in" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--color-gold)', marginBottom: '1rem' }}>
            <i className="fa-solid fa-circle-plus" /> {editing ? 'Modifier le quiz' : 'Nouveau quiz'}
          </h3>
          <form onSubmit={submit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.85rem' }}>
              <div className="form-group">
                <label>Titre *</label>
                <input type="text" required value={form.titre} onChange={(e) => setForm({ ...form, titre: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Date de création</label>
                <input type="date" value={form.date_creation} onChange={(e) => setForm({ ...form, date_creation: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Date limite</label>
                <input type="date" value={form.date_limite} onChange={(e) => setForm({ ...form, date_limite: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                rows={2} value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Décrivez brièvement le quiz…"
              />
            </div>

            <h4 style={{ color: 'var(--color-gold)', margin: '1.25rem 0 0.85rem' }}>
              <i className="fa-solid fa-list-check" /> Questions ({form.questions.length})
            </h4>
            {form.questions.map((q, i) => (
              <QuestionBuilder
                key={i} question={q} index={i}
                onChange={(updated) => updateQuestion(i, updated)}
                onRemove={() => removeQuestion(i)}
              />
            ))}
            <button type="button" onClick={addQuestion} className="btn btn-outline" style={{ marginTop: '0.5rem' }}>
              <i className="fa-solid fa-plus" /> Ajouter une question
            </button>

            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem' }}>
              <button type="submit" className="btn btn-primary">
                <i className="fa-solid fa-check" /> {editing ? 'Mettre à jour' : 'Créer le quiz'}
              </button>
              <button type="button" onClick={cancel} className="btn btn-ghost">Annuler</button>
            </div>
          </form>
        </div>
      )}

      {/* Stats globales */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 28, color: 'var(--color-gold)', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>{quizzes.length}</div>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Quiz créés</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 28, color: 'var(--color-success)', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>{scores.length}</div>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Réponses totales</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 28, color: 'var(--color-warning)', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
            {scores.length ? Math.round(scores.reduce((acc, s) => acc + (s.score / s.total) * 100, 0) / scores.length) : 0}%
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Moyenne générale</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 28, color: 'var(--color-gold-medium)', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
            {new Set(scores.map((s) => s.membre_id)).size}
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Participants uniques</p>
        </div>
      </div>

      {/* Liste quiz */}
      <h2 style={{ color: 'var(--color-gold)', fontSize: '1.4rem', marginBottom: '1rem' }}>Liste des quiz</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1rem' }}>
        {quizzes.map((q) => {
          const qScores = scores.filter((s) => s.quiz_id === q.id);
          const qAvg = qScores.length
            ? Math.round(qScores.reduce((acc, s) => acc + (s.score / s.total) * 100, 0) / qScores.length)
            : 0;
          return (
            <div key={q.id} className="card">
              <h3 style={{ color: 'var(--color-gold)' }}>{q.titre}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginTop: '0.3rem' }}>{q.description}</p>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
                <i className="fa-regular fa-calendar" /> Créé le {formatDate(q.date_creation)} ·{' '}
                <i className="fa-regular fa-clock" style={{ marginLeft: 6 }} /> Limite {formatDate(q.date_limite)}
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                <span className="badge badge-gold">{q.questions.length} questions</span>
                <span className="badge badge-success">{qScores.length} réponses</span>
                {qScores.length > 0 && <span className="badge badge-warning">Moy. {qAvg}%</span>}
              </div>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.85rem' }}>
                <button onClick={() => startEdit(q)} className="btn btn-ghost" style={{ padding: '0.4rem 0.85rem', fontSize: '0.85rem' }}>
                  <i className="fa-solid fa-pen" /> Modifier
                </button>
                <button onClick={() => setViewing(q.id)} className="btn btn-outline" style={{ padding: '0.4rem 0.85rem', fontSize: '0.85rem' }}>
                  <i className="fa-solid fa-chart-line" /> Réponses
                </button>
                <button onClick={() => remove(q.id)} className="btn btn-danger" style={{ padding: '0.4rem 0.85rem', fontSize: '0.85rem' }}>
                  <i className="fa-solid fa-trash" /> Supprimer
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal résultats */}
      {viewing && quizInfo && (
        <div
          style={{
            position: 'fixed', inset: 0, background: 'rgba(30,42,47,0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 200, padding: '1rem'
          }}
          onClick={() => setViewing(null)}
        >
          <div
            className="card fade-in"
            style={{ maxWidth: 700, width: '100%', maxHeight: '85vh', overflowY: 'auto' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.85rem' }}>
              <h3 style={{ color: 'var(--color-gold)' }}>Résultats — {quizInfo.titre}</h3>
              <button onClick={() => setViewing(null)} className="btn btn-ghost" style={{ padding: '0.3rem 0.6rem' }}>
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <span className="badge badge-gold">{quizInfo.questions.length} questions</span>
              <span className="badge badge-success">{quizScores.length} participations</span>
              <span className="badge badge-warning">Moyenne {avg}%</span>
            </div>
            {quizScores.length === 0 ? (
              <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', padding: '1.5rem' }}>
                Aucun membre n'a encore répondu à ce quiz.
              </p>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'var(--color-bg-tertiary)' }}>
                    <th style={{ padding: '0.6rem', textAlign: 'left', fontSize: '0.85rem' }}>Membre</th>
                    <th style={{ padding: '0.6rem', textAlign: 'left', fontSize: '0.85rem' }}>Score</th>
                    <th style={{ padding: '0.6rem', textAlign: 'left', fontSize: '0.85rem' }}>%</th>
                    <th style={{ padding: '0.6rem', textAlign: 'left', fontSize: '0.85rem' }}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {quizScores
                    .sort((a, b) => (b.score / b.total) - (a.score / a.total))
                    .map((s) => {
                      const m = members.find((x) => x.id === s.membre_id);
                      const pct = formatPercent(s.score, s.total);
                      return (
                        <tr key={s.id} style={{ borderTop: '1px solid var(--color-border)' }}>
                          <td style={{ padding: '0.6rem', fontSize: '0.9rem' }}>{m ? m.nom : `Membre #${s.membre_id}`}</td>
                          <td style={{ padding: '0.6rem', fontSize: '0.9rem' }}>{s.score}/{s.total}</td>
                          <td style={{ padding: '0.6rem', fontSize: '0.9rem' }}>
                            <span className={`badge ${pct >= 70 ? 'badge-success' : pct >= 50 ? 'badge-warning' : 'badge-error'}`}>
                              {pct}%
                            </span>
                          </td>
                          <td style={{ padding: '0.6rem', fontSize: '0.9rem' }}>{formatDate(s.date)}</td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
