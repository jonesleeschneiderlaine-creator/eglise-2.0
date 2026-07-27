// Données par défaut des quiz
export const defaultQuizzes = [
  {
    id: 1,
    titre: "Connaissances bibliques",
    description: "Testez vos connaissances générales sur la Bible.",
    date_creation: "2026-01-20",
    date_limite: "2026-12-31",
    questions: [
      {
        id: 1,
        question: "Combien de livres comporte la Bible ?",
        type: "unique",
        options: ["27", "39", "66", "73"],
        reponse_correcte: [2]
      },
      {
        id: 2,
        question: "Quels sont les premiers livres de la Bible ?",
        type: "multiple",
        options: ["Genèse", "Exode", "Lévitique", "Nombres"],
        reponse_correcte: [0, 1, 2, 3]
      },
      {
        id: 3,
        question: "La grâce par la foi en Christ nous sauve.",
        type: "unique",
        options: ["Vrai", "Faux"],
        reponse_correcte: [0]
      },
      {
        id: 4,
        question: "Qui sont les premiers disciples appelés par Jésus ?",
        type: "multiple",
        options: ["Pierre", "André", "Paul", "Jean"],
        reponse_correcte: [0, 1, 3]
      },
      {
        id: 5,
        question: "Quel est le premier miracle de Jésus ?",
        type: "unique",
        options: [
          "La multiplication des pains",
          "Changer l'eau en vin à Cana",
          "La guérison de l'aveugle",
          "La résurrection de Lazare"
        ],
        reponse_correcte: [1]
      }
    ]
  },
  {
    id: 2,
    titre: "La grâce et la foi",
    description: "Approfondissez votre compréhension de la grâce par la foi.",
    date_creation: "2026-02-10",
    date_limite: "2026-12-31",
    questions: [
      {
        id: 1,
        question: "Que signifie « être sauvé par la grâce » ?",
        type: "unique",
        options: [
          "C'est mériter son salut par ses œuvres",
          "C'est recevoir le salut comme un don gratuit de Dieu",
          "C'est suivre toutes les lois religieuses",
          "C'est appartenir à une église"
        ],
        reponse_correcte: [1]
      },
      {
        id: 2,
        question: "Quel verset résume le mieux l'idée de la grâce par la foi ?",
        type: "unique",
        options: [
          "Jean 3:16",
          "Éphésiens 2:8",
          "Genèse 1:1",
          "Psaume 23"
        ],
        reponse_correcte: [1]
      },
      {
        id: 3,
        question: "Cochez les éléments qui caractérisent la foi chrétienne :",
        type: "multiple",
        options: [
          "La confiance en Dieu",
          "L'amour du prochain",
          "La richesse matérielle",
          "L'étude de la Parole"
        ],
        reponse_correcte: [0, 1, 3]
      }
    ]
  },
  {
    id: 3,
    titre: "Vie de Jésus",
    description: "Parcourez les moments clés de la vie de Jésus-Christ.",
    date_creation: "2026-03-05",
    date_limite: "2026-12-31",
    questions: [
      {
        id: 1,
        question: "Où Jésus est-il né ?",
        type: "unique",
        options: ["Nazareth", "Bethléem", "Jérusalem", "Capharnaüm"],
        reponse_correcte: [1]
      },
      {
        id: 2,
        question: "Qui a baptisé Jésus ?",
        type: "unique",
        options: ["Pierre", "Jean-Baptiste", "Paul", "Matthieu"],
        reponse_correcte: [1]
      },
      {
        id: 3,
        question: "Combien de miracles Jésus a-t-il accomplis selon les évangiles ?",
        type: "unique",
        options: [
          "Exactement 7",
          "Exactement 12",
          "Exactement 40",
          "Un grand nombre, sans chiffre exact"
        ],
        reponse_correcte: [3]
      }
    ]
  }
];

// Notes par défaut (résultats)
export const defaultQuizScores = [
  {
    id: 1,
    membre_id: 2,
    quiz_id: 1,
    score: 4,
    total: 5,
    date: "2026-02-15",
    reponses: [2, 0, 0, 1, 1]
  },
  {
    id: 2,
    membre_id: 4,
    quiz_id: 1,
    score: 5,
    total: 5,
    date: "2026-02-20",
    reponses: [2, 1, 0, 0, 1]
  },
  {
    id: 3,
    membre_id: 4,
    quiz_id: 2,
    score: 3,
    total: 3,
    date: "2026-03-10",
    reponses: [1, 1, 0]
  }
];
