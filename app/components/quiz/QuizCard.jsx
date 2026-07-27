'use client';

import { useState } from 'react';
import { useAppData } from '../../hooks/AppDataContext.jsx';
import { formatDate, isAnswerCorrect, calculateScore } from '../../utils/quizHelpers';

export default function QuizCard({ quiz, memberId }) {
  const { addScore, members, scores } = useAppData();
  const [open, setOpen] = useState(false);
  const [reponses, setReponses] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const member = members.find((m) => m.id === memberId);
  const alreadyDone = member && (member.quiz_completed || []).includes(quiz.id);
  const lastScore = scores
    .filter((s) => s.quiz_id === quiz.id && s.membre_id === memberId)
    .sort((a, b) => new Date(b.date) - new Date(a.date))[0];

  const toggle = (qid, optIdx, type) => {
    setReponses((prev) => {
      const current = prev[qid] || [];
      if (type === 'unique') return { ...prev, [qid]: [optIdx] };
      if (current.includes(optIdx)) return { ...prev, [qid]: current.filter((x) => x !== optIdx) };
      return { ...prev, [qid]: [...current, optIdx] };
    });
  };

  const submit = () => {
    const { score, total } = calculateScore(quiz, reponses);
    const entry = {
      membre_id: memberId,
      quiz_id: quiz.id,
      score,
      total,
      date: new Date().toISOString().slice(0, 10),
      reponses
    };
    addScore(entry);
    setSubmitted({ score, total });
  };

  const reset = () => {
    setReponses({});
    setSubmitted(null);
    setOpen(false);
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 220 }}>
          <h3 style={{ color: 'var(--color-gold)', marginBottom: '0.4rem' }}>{quiz.titre}</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>{quiz.description}</p>
          <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
            <i className="fa-regular fa-calendar" /> Créé le {formatDate(quiz.date_creation)} ·{' '}
            <i className="fa-solid fa-list" style={{ marginLeft: 4 }} /> {quiz.questions.length} questions
          </div>
          {alreadyDone && lastScore && (
            <div style={{ marginTop: '0.5rem' }}>
              <span className="badge badge-success">
                <i className="fa-solid fa-check" /> Déjà complété — {lastScore.score}/{lastScore.total}
              </span>
            </div>
          )}
        </div>
        <button onClick={() => setOpen(!open)} className="btn btn-primary">
          {open ? <><i className="fa-solid fa-xmark" /> Fermer</> : <><i className="fa-solid fa-play" /> Répondre</>}
        </button>
      </div>

      {open && (
        <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '1rem' }}>
              <div
                style={{
                  width: 80, height: 80, borderRadius: '50%',
                  background: 'var(--gradient-gold)',
                  color: '#fff', fontSize: 28, fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 1rem'
                }}
              >
                {submitted.score}/{submitted.total}
              </div>
              <h3 style={{ color: 'var(--color-gold)' }}>Quiz terminé !</h3>
              <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
                Score : <strong>{Math.round((submitted.score / submitted.total) * 100)}%</strong>
              </p>
              <button onClick={reset} className="btn btn-outline" style={{ marginTop: '1rem' }}>
                <i className="fa-solid fa-arrow-left" /> Fermer
              </button>
            </div>
          ) : (
            <>
              {quiz.questions.map((q, i) => (
                <div key={q.id} style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ color: 'var(--color-text)', fontFamily: 'var(--font-sans)', fontSize: '1rem', marginBottom: '0.6rem' }}>
                    {i + 1}. {q.question}{' '}
                    <span className="badge badge-gold" style={{ fontSize: '0.7rem' }}>
                      {q.type === 'unique' ? 'Choix unique' : 'Choix multiple'}
                    </span>
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {q.options.map((opt, oi) => {
                      const selected = (reponses[q.id] || []).includes(oi);
                      return (
                        <label
                          key={oi}
                          style={{
                            display: 'flex', alignItems: 'center', gap: '0.6rem',
                            padding: '0.55rem 0.85rem',
                            border: `1.5px solid ${selected ? 'var(--color-gold)' : 'var(--color-border)'}`,
                            borderRadius: 'var(--radius-sm)',
                            cursor: 'pointer',
                            background: selected ? 'rgba(184, 134, 11, 0.08)' : '#fff',
                            transition: 'all 0.2s ease'
                          }}
                        >
                          <input
                            type={q.type === 'unique' ? 'radio' : 'checkbox'}
                            name={`q_${q.id}`}
                            checked={selected}
                            onChange={() => toggle(q.id, oi, q.type)}
                            style={{ accentColor: 'var(--color-gold)' }}
                          />
                          <span>{opt}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
              <button onClick={submit} className="btn btn-primary" style={{ width: '100%' }}>
                <i className="fa-solid fa-paper-plane" /> Soumettre mes réponses
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
