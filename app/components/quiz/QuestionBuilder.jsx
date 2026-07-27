'use client';

export default function QuestionBuilder({ question, index, onChange, onRemove }) {
  const updateField = (field, value) => onChange({ ...question, [field]: value });
  const updateOption = (i, value) => {
    const newOpts = [...question.options];
    newOpts[i] = value;
    updateField('options', newOpts);
  };
  const addOption = () => {
    if (question.options.length >= 8) return;
    updateField('options', [...question.options, '']);
  };
  const removeOption = (i) => {
    if (question.options.length <= 2) return;
    const newOpts = question.options.filter((_, idx) => idx !== i);
    const newCorrect = (question.reponse_correcte || [])
      .filter((idx) => idx !== i)
      .map((idx) => (idx > i ? idx - 1 : idx));
    onChange({ ...question, options: newOpts, reponse_correcte: newCorrect });
  };
  const toggleCorrect = (i) => {
    const current = question.reponse_correcte || [];
    if (question.type === 'unique') {
      onChange({ ...question, reponse_correcte: [i] });
    } else {
      if (current.includes(i)) {
        onChange({ ...question, reponse_correcte: current.filter((x) => x !== i) });
      } else {
        onChange({ ...question, reponse_correcte: [...current, i].sort() });
      }
    }
  };

  return (
    <div className="card" style={{ background: 'var(--color-bg-tertiary)', marginBottom: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.6rem' }}>
        <strong style={{ color: 'var(--color-gold)' }}>Question {index + 1}</strong>
        <button
          type="button" onClick={onRemove}
          className="btn btn-danger"
          style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem' }}
        >
          <i className="fa-solid fa-xmark" />
        </button>
      </div>
      <div className="form-group">
        <label>Énoncé *</label>
        <input
          type="text" value={question.question}
          onChange={(e) => updateField('question', e.target.value)}
          placeholder="Tapez votre question…"
        />
      </div>
      <div className="form-group">
        <label>Type</label>
        <select value={question.type} onChange={(e) => updateField('type', e.target.value)}>
          <option value="unique">Choix unique (une seule bonne réponse)</option>
          <option value="multiple">Choix multiple (plusieurs bonnes réponses)</option>
        </select>
      </div>
      <div className="form-group">
        <label>
          Options <span style={{ color: 'var(--color-text-secondary)', fontWeight: 400, fontSize: '0.85rem' }}>
            (cochez {question.type === 'unique' ? 'la bonne réponse' : 'les bonnes réponses'})
          </span>
        </label>
        {question.options.map((opt, i) => {
          const isCorrect = (question.reponse_correcte || []).includes(i);
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
              <input
                type={question.type === 'unique' ? 'radio' : 'checkbox'}
                name={`correct_q_${question.id}_${index}`}
                checked={isCorrect}
                onChange={() => toggleCorrect(i)}
                style={{ accentColor: 'var(--color-gold)', width: 20, height: 20 }}
                title="Bonne réponse"
              />
              <input
                type="text" value={opt}
                onChange={(e) => updateOption(i, e.target.value)}
                placeholder={`Option ${i + 1}`}
                style={{ flex: 1 }}
              />
              <button
                type="button" onClick={() => removeOption(i)}
                disabled={question.options.length <= 2}
                className="btn btn-ghost"
                style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem', opacity: question.options.length <= 2 ? 0.4 : 1 }}
                title="Supprimer l'option"
              >
                <i className="fa-solid fa-trash" />
              </button>
            </div>
          );
        })}
        {question.options.length < 8 && (
          <button type="button" onClick={addOption} className="btn btn-outline" style={{ padding: '0.4rem 0.85rem', fontSize: '0.85rem', marginTop: '0.4rem' }}>
            <i className="fa-solid fa-plus" /> Ajouter une option
          </button>
        )}
      </div>
    </div>
  );
}
