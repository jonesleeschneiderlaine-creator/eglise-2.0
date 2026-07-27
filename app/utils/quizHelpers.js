// Helpers pour les quiz
// Compare deux ensembles de réponses (mêmes indices)
export function isAnswerCorrect(question, userAnswers) {
  if (!Array.isArray(userAnswers)) return false;
  const correct = [...question.reponse_correcte].sort();
  const given = [...userAnswers].sort();
  if (correct.length !== given.length) return false;
  return correct.every((v, i) => v === given[i]);
}

export function calculateScore(quiz, reponses) {
  // reponses = { [questionId]: [indices] }
  let score = 0;
  quiz.questions.forEach((q) => {
    const userAns = reponses[q.id] || [];
    if (isAnswerCorrect(q, userAns)) score += 1;
  });
  return { score, total: quiz.questions.length };
}

export function formatPercent(score, total) {
  if (!total) return 0;
  return Math.round((score / total) * 100);
}

export function formatDate(d) {
  if (!d) return '';
  try {
    return new Date(d).toLocaleDateString('fr-FR', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  } catch (e) {
    return d;
  }
}

export function formatDateTime(d) {
  if (!d) return '';
  try {
    return new Date(d).toLocaleString('fr-FR', {
      year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  } catch (e) {
    return d;
  }
}
