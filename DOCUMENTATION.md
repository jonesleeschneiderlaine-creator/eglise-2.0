# 📖 Documentation complète

## Église de DIEU de la Grâce par la Foi en Christ

> **Site web officiel** de l'église, développé en **Next.js 14 (App Router)**.
> Moderne, responsive, prêt à l'emploi, avec une administration complète et un système de quiz.

---

## 📑 Table des matières

1. [Présentation du projet](#-1-présentation-du-projet)
2. [Stack technique](#-2-stack-technique)
3. [Installation et démarrage](#-3-installation-et-démarrage)
4. [Charte graphique (couleurs)](#-4-charte-graphique-couleurs)
5. [Structure du projet](#-5-structure-du-projet)
6. [Description détaillée des pages](#-6-description-détaillée-des-pages)
7. [Espace administration](#-7-espace-administration)
8. [Système de données (localStorage)](#-8-système-de-données-localstorage)
9. [Composants réutilisables](#-9-composants-réutilisables)
10. [Helpers et utilitaires](#-10-helpers-et-utilitaires)
11. [Structure des données (modèles)](#-11-structure-des-données-modèles)
12. [Responsive design](#-12-responsive-design)
13. [Roadmap et évolutions possibles](#-13-roadmap-et-évolutions-possibles)
14. [FAQ / Dépannage](#-14-faq--dépannage)

---

## 🏛 1. Présentation du projet

Ce site a pour vocation de :

- **Présenter** l'église « Église de DIEU de la Grâce par la Foi en Christ » et sa mission.
- **Informer** la communauté des événements à venir (cultes, études bibliques, veillées, etc.).
- **Mettre en avant** le Pasteur Élisée Rome et les membres de l'église (deux lieux de culte : Bobin et Fortin).
- **Faciliter les dons** (Moncash, Natcash, compte bancaire, Zelle).
- **Héberger les vidéos** des prédications et enseignements.
- **Permettre l'évaluation** des connaissances bibliques via un système de quiz interactif.
- **Offrir un espace d'administration** protégé par mot de passe pour gérer événements, membres et quiz.

### ✨ Fonctionnalités clés

| Domaine | Fonctionnalités |
|--------|-----------------|
| **Vitrine** | Hero, mission, pasteur, galerie, événements, dons, contact |
| **Vidéos** | Intégration YouTube avec date et description |
| **Membres** | Liste publique, recherche, filtres, profils détaillés, statistiques quiz |
| **Quiz** | Choix unique / choix multiple, correction automatique, historique des notes |
| **Admin** | Tableau de bord, CRUD complet, export CSV, statistiques |
| **Stockage** | localStorage (prêt pour Supabase / Firebase) |

---

## 🛠 2. Stack technique

| Technologie | Version | Rôle |
|-------------|---------|------|
| **Next.js** | 14.2.5 | Framework React avec App Router |
| **React** | 18.3.1 | Bibliothèque UI |
| **Tailwind CSS** | 3.4.10 | Framework CSS utilitaire (palette custom) |
| **Font Awesome** | 6.6 | Icônes (via `@fortawesome/fontawesome-free`) |
| **Google Fonts** | — | Cormorant Garamond (titres) + Inter (corps) |
| **JavaScript** | ES2022 | — |

> **Note** : Pas de base de données externe. Les données sont stockées dans le **localStorage** du navigateur. L'architecture est compatible avec une migration vers **Supabase** ou **Firebase** sans refactor majeur (le contexte `AppDataContext` est l'unique point d'accès aux données).

---

## 🚀 3. Installation et démarrage

### Pré-requis

- Node.js **>= 18**
- npm (livré avec Node)

### Étapes

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en mode développement (port 3000)
npm run dev

# 3. Build de production
npm run build

# 4. Démarrer en production
npm start
```

Puis ouvrez [http://localhost:3000](http://localhost:3000).

### Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Démarre le serveur de développement avec hot reload |
| `npm run build` | Génère le build de production dans `.next/` |
| `npm start` | Sert le build de production |
| `npm run lint` | Lance ESLint avec la config Next.js |

---

## 🎨 4. Charte graphique (couleurs)

Les couleurs sont **strictement** celles demandées. Elles sont déclarées à **3 endroits** pour garantir la cohérence :

### 4.1. Variables CSS — `app/styles/variables.css`

```css
:root {
  --color-gold:         #b8860b;  /* Couleur principale (Or foncé) */
  --color-gold-light:   #e9c46a;  /* Or clair (secondaire) */
  --color-gold-medium:  #c9a03d;  /* Or moyen (tertiaire) */
  --color-gold-soft:    #d4a33a;  /* Or doux (accentuation) */
  --color-gold-vibrant: #dbb45c;  /* Boutons et liens */
  --gradient-gold:      linear-gradient(135deg, #b8860b, #d4a33a);

  --color-text:         #1e2a2f;  /* Texte principal */
  --color-text-secondary: #3e2c22;
  --color-bg:           #ffffff;
  --color-bg-secondary: #fefaf0;  /* Crème */
  --color-bg-tertiary:  #fffcf5;  /* Beige clair */
  --color-border:       #f0e2c5;
  --color-success:      #27ae60;
  --color-error:        #e74c3c;
  --color-warning:      #f39c12;
}
```

### 4.2. Tailwind — `tailwind.config.js`

Les mêmes couleurs sont exposées en classes Tailwind :

```js
colors: {
  gold:   { DEFAULT: '#b8860b', light: '#e9c46a', medium: '#c9a03d', soft: '#d4a33a', vibrant: '#dbb45c' },
  ink:    { DEFAULT: '#1e2a2f', secondary: '#3e2c22' },
  cream:  { DEFAULT: '#fefaf0', light: '#fffcf5' },
  border: '#f0e2c5',
  success: '#27ae60', danger: '#e74c3c', warning: '#f39c12'
}
```

> **Bonne pratique** : modifier une couleur dans `variables.css` **et** `tailwind.config.js` pour rester synchronisé.

---

## 📁 5. Structure du projet

```
eglise-grace/
├── app/                              # App Router
│   ├── layout.js                     # Layout racine (Header + Footer + Provider)
│   ├── page.js                       # Page d'accueil
│   ├── globals.css                   # Styles globaux (Tailwind + variables)
│   ├── styles/
│   │   └── variables.css             # Variables CSS de la charte
│   ├── video/
│   │   └── page.js                   # Page vidéos YouTube
│   ├── membres/
│   │   ├── page.js                   # Liste publique + quiz
│   │   └── [id]/
│   │       └── page.js               # Profil d'un membre
│   ├── admin/
│   │   ├── page.js                   # Tableau de bord
│   │   ├── login/
│   │   │   └── page.js               # Page de connexion
│   │   ├── evenements/
│   │   │   └── page.js               # CRUD événements
│   │   ├── membres/
│   │   │   └── page.js               # CRUD membres + export CSV
│   │   └── quiz/
│   │       └── page.js               # CRUD quiz + résultats
│   ├── components/
│   │   ├── Header.jsx                # Navigation principale
│   │   ├── Footer.jsx                # Pied de page
│   │   ├── membres/
│   │   │   ├── MemberCard.jsx        # Carte membre
│   │   │   └── MemberProfile.jsx     # Profil complet
│   │   ├── quiz/
│   │   │   ├── QuizCard.jsx          # Carte quiz interactive
│   │   │   └── QuestionBuilder.jsx   # Constructeur de question (admin)
│   │   └── admin/
│   │       ├── AdminGuard.jsx        # Protection des routes admin
│   │       └── AdminLayout.jsx       # Layout admin (onglets)
│   ├── hooks/
│   │   └── AppDataContext.jsx        # Context React (état global)
│   ├── data/
│   │   ├── defaultEvents.js          # Événements par défaut
│   │   ├── defaultMembers.js         # Membres par défaut
│   │   └── defaultQuizzes.js         # Quiz + scores par défaut
│   └── utils/
│       ├── localStorage.js           # Helpers localStorage SSR-safe
│       └── quizHelpers.js            # Logique de correction de quiz
├── public/
│   └── images/                       # Images statiques
│       ├── hero/                     # Image de fond du hero
│       ├── gallery/                  # Galerie d'accueil
│       └── membres/                  # Photos des membres
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── jsconfig.json
└── README.md
```

---

## 🌐 6. Description détaillée des pages

### 6.1. Page d'accueil — `/` (app/page.js)

| Section | Contenu |
|---------|---------|
| **Hero** | Titre, sous-titre, image de fond, 2 boutons d'appel à l'action |
| **Notre mission** | 3 cartes (Enseigner / Servir / Témoigner) |
| **Notre pasteur** | Photo + bio du Pasteur Élisée Rome |
| **Galerie** | 6 images en grille responsive |
| **Événements** | Filtres (Toutes / Bobin / Fortin) + cartes |
| **Dons** | 4 modes de paiement avec bouton « Copier » |
| **Contact** | Adresses des 2 lieux, horaires, email |

**Ancres** : `#evenements`, `#dons`, `#contact` (liens depuis le header).

### 6.2. Page Vidéos — `/video` (app/video/page.js)

- Bannière avec bouton retour.
- Grille de vidéos **YouTube embarquées** via `<iframe>`.
- Chaque carte : date, titre, description.
- Bouton retour vers l'accueil.

> Pour ajouter une vidéo : copiez l'URL d'intégration YouTube (ex : `https://www.youtube.com/embed/XXXXX`) et ajoutez un objet dans le tableau `VIDEOS` de `app/video/page.js`.

### 6.3. Page Membres — `/membres` (app/membres/page.js)

**Section Membres :**
- Liste en grille de cartes (avatar, nom, rôle, email).
- **Recherche** en temps réel (nom ou email).
- **Filtre** par rôle (Tous, Pasteur, Diacre, Animateur, Responsable, Membre).
- Clic sur une carte → page profil.

**Section Quiz :**
- Sélecteur « Répondre en tant que : » (le membre actif).
- Liste des quiz disponibles.
- Chaque quiz s'ouvre en mode interactif (réponses radio/checkbox).
- Soumission → correction automatique + score ajouté à l'historique du membre.

### 6.4. Page Profil Membre — `/membres/[id]` (app/membres/[id]/page.js)

- En-tête : photo, nom, rôle, email, téléphone, bio.
- **4 statistiques** : quiz complétés, moyenne, meilleur score, total dispo.
- **Historique des quiz** : score, pourcentage, date, barre de progression colorée.

### 6.5. Page Vidéos — `/video`

Liste des vidéos YouTube avec date / titre / description.

---

## 🔐 7. Espace administration

### 7.1. Connexion

- **URL** : `/admin` (redirige vers `/admin/login` si non authentifié)
- **Mot de passe** : `admin123`
- Persistance : localStorage (`eglise_auth`)

> 🔒 **Pour changer le mot de passe** : ouvrez `app/hooks/AppDataContext.jsx`, ligne :
> ```js
> const login = useCallback((password) => password === 'admin123', []);
> ```
> Remplacez `'admin123'` par votre mot de passe.

### 7.2. Tableau de bord — `/admin`

- 4 cartes de statistiques (membres, événements, quiz, réponses).
- 4 tuiles d'accès rapide.
- Aperçu des 3 prochains événements.

### 7.3. Gestion des événements — `/admin/evenements`

- **Créer** un événement (formulaire complet).
- **Modifier** un événement existant.
- **Basculer** le statut OUVERT / FERMÉ en un clic.
- **Supprimer** avec confirmation.
- Tri par date (récent → ancien).

### 7.4. Gestion des membres — `/admin/membres`

- **Créer / Modifier / Supprimer** un membre.
- Recherche par nom/email + filtre par rôle.
- **Export CSV** : génère un fichier `membres_YYYY-MM-DD.csv` avec ID, Nom, Email, Téléphone, Rôle, Date d'inscription.

### 7.5. Gestion des quiz — `/admin/quiz`

- **Créer un quiz** : titre, description, date de création, date limite.
- **Ajouter des questions** au quiz :
  - **Choix unique** (radio) — une seule bonne réponse.
  - **Choix multiple** (checkbox) — plusieurs bonnes réponses.
  - Jusqu'à 8 options par question.
- **Modifier** ou **supprimer** un quiz.
- **Voir les résultats** : tableau trié par score décroissant avec moyenne du quiz.

### 7.6. Sécurité

L'admin utilise un **guard** (`AdminGuard.jsx`) qui :
1. Lit `localStorage.getItem('eglise_auth')` au montage.
2. Redirige vers `/admin/login` si non authentifié.
3. Affiche un état de chargement tant que l'hydratation n'est pas terminée.

> ⚠️ Le mot de passe est en **clair dans le code** (suffisant pour un MVP / site interne). Pour un usage en production réelle, migrez vers une authentification côté serveur (NextAuth, Supabase Auth, etc.).

---

## 💾 8. Système de données (localStorage)

### 8.1. Architecture

```
┌────────────────────────────────────────┐
│       AppDataProvider (Context)        │
│   - useState (events, members, …)      │
│   - useEffect → lsSet à chaque change  │
│   - Méthodes : add, update, delete     │
└───────────────┬────────────────────────┘
                │
                ▼
   ┌──────────────────────────┐
   │ localStorage (navigator)  │
   │ eglise_events            │
   │ eglise_members           │
   │ eglise_quizzes           │
   │ eglise_scores            │
   │ eglise_auth              │
   └──────────────────────────┘
```

### 8.2. Cycle de vie

1. **Premier chargement** : `useEffect` lit les clés localStorage. Si absentes, les données par défaut (de `app/data/`) sont utilisées.
2. **Modification** : les setters du contexte (`addEvent`, `updateMember`, etc.) mettent à jour le state.
3. **Persistance** : un `useEffect` séparé écrit automatiquement dans localStorage à chaque changement.
4. **Rechargement de page** : les données sont restaurées depuis localStorage.

### 8.3. Migration vers une vraie base

Pour passer à Supabase / Firebase :
1. Remplacez les `lsGet` / `lsSet` par des appels `supabase.from('events').select()` etc.
2. Conservez l'API publique du contexte (`addEvent`, `updateMember`, etc.) — les composants ne changent pas.

---

## 🧩 9. Composants réutilisables

### `<Header />` — `app/components/Header.jsx`
- Logo, navigation, lien admin.
- Sticky avec changement d'apparence au scroll.
- **Menu burger** sur écran ≤ 900px.

### `<Footer />` — `app/components/Footer.jsx`
- 4 colonnes : église, navigation, lieux, réseaux sociaux.
- Fond sombre `#1e2a2f`, accent doré.

### `<MemberCard />` — `app/components/membres/MemberCard.jsx`
- Carte cliquable : avatar (initiales sur dégradé doré), nom, rôle, email.

### `<MemberProfile />` — `app/components/membres/MemberProfile.jsx`
- Profil complet avec statistiques et historique des quiz.

### `<QuizCard />` — `app/components/quiz/QuizCard.jsx`
- Quiz interactif (radio / checkbox), correction automatique, badge « Déjà complété ».

### `<QuestionBuilder />` — `app/components/quiz/QuestionBuilder.jsx`
- Constructeur de question : énoncé, type, options (jusqu'à 8), marquage des bonnes réponses.

### `<AdminGuard />` — `app/components/admin/AdminGuard.jsx`
- Protège les routes admin, redirige vers login.

### `<AdminLayout />` — `app/components/admin/AdminLayout.jsx`
- Layout admin avec onglets (Dashboard, Événements, Membres, Quiz) et bouton déconnexion.

---

## 🔧 10. Helpers et utilitaires

### `utils/localStorage.js`

| Fonction | Rôle |
|----------|------|
| `lsGet(key, fallback)` | Lecture SSR-safe |
| `lsSet(key, value)` | Écriture SSR-safe |
| `lsRemove(key)` | Suppression |
| `uid()` | Génère un identifiant unique |

### `utils/quizHelpers.js`

| Fonction | Rôle |
|----------|------|
| `isAnswerCorrect(question, userAnswers)` | Compare deux tableaux d'indices |
| `calculateScore(quiz, reponses)` | Calcule score + total |
| `formatPercent(score, total)` | Renvoie un entier 0-100 |
| `formatDate(d)` | Format français long |
| `formatDateTime(d)` | Format français avec heure |

---

## 📊 11. Structure des données (modèles)

### Membre
```js
{
  id: 1,
  nom: "Élisée Rome",
  email: "elisee.rome@eglise-grace.org",
  telephone: "+509 3456 7890",
  role: "Pasteur",  // "Membre" | "Diacre" | "Pasteur" | "Animateur" | "Responsable"
  photo: "/images/membres/pasteur.jpg",
  date_inscription: "2024-01-10",
  bio: "Pasteur principal…",
  quiz_completed: [1]  // IDs des quiz complétés
}
```

### Événement
```js
{
  id: 1,
  titre: "Culte d'adoration dominical",
  description: "Célébration de louange…",
  date: "2026-08-03",   // ISO yyyy-mm-dd
  heure: "09:00",       // HH:mm
  lieu: "Bobin",         // "Bobin" | "Fortin"
  statut: "OUVERT"       // "OUVERT" | "FERMÉ"
}
```

### Quiz
```js
{
  id: 1,
  titre: "Connaissances bibliques",
  description: "Testez vos connaissances…",
  date_creation: "2026-01-20",
  date_limite: "2026-12-31",
  questions: [
    {
      id: 1,
      question: "Combien de livres comporte la Bible ?",
      type: "unique",        // "unique" | "multiple"
      options: ["27", "39", "66", "73"],
      reponse_correcte: [2]  // indices dans options
    }
  ]
}
```

### Note de quiz
```js
{
  id: 1,
  membre_id: 1,
  quiz_id: 1,
  score: 8,                  // bonnes réponses
  total: 10,                 // total questions
  date: "2026-01-25",
  reponses: { [questionId]: [indices] }
}
```

---

## 📱 12. Responsive design

| Breakpoint | Comportement |
|-----------|--------------|
| **> 900px** | Navigation horizontale complète |
| **≤ 900px** | Menu burger, navigation en colonne |
| **≤ 768px** | Grilles 2 colonnes max, cartes empilées |
| **≤ 480px** | 1 colonne, tableaux scrollables horizontalement |

Toutes les grilles utilisent `repeat(auto-fit, minmax(280px, 1fr))` pour s'adapter fluidement.

---

## 🚧 13. Roadmap et évolutions possibles

| Priorité | Amélioration |
|----------|--------------|
| 🔴 Haute | Remplacer localStorage par **Supabase** ou **Firebase** |
| 🔴 Haute | Système d'authentification admin (NextAuth) avec hash bcrypt |
| 🟡 Moyenne | Upload d'images pour les membres (au lieu d'URL) |
| 🟡 Moyenne | Notifications par email pour les nouveaux événements |
| 🟡 Moyenne | Calendrier visuel des événements |
| 🟢 Basse | Multi-langues (français / créole haïtien) |
| 🟢 Basse | Mode sombre |
| 🟢 Basse | Système de commentaires sous les vidéos |
| 🟢 Basse | PWA (installation mobile) |

---

## ❓ 14. FAQ / Dépannage

### Q : Le menu burger ne s'affiche pas sur mobile ?
Vérifiez que `globals.css` est bien importé dans `app/layout.js` (c'est le cas par défaut).

### Q : J'ai modifié une couleur dans `variables.css` mais rien ne change ?
Les classes Tailwind et le CSS utilisent des **sélecteurs différents**. Modifiez **aussi** `tailwind.config.js`, ou bien utilisez directement les variables CSS (`color: var(--color-gold)`).

### Q : Les données ne se sauvent pas ?
Vérifiez que vous n'êtes pas en navigation privée (localStorage désactivé). Ouvrez la console et tapez `localStorage.getItem('eglise_members')` pour vérifier.

### Q : Comment ajouter une vraie photo pour un membre ?
1. Placez l'image dans `public/images/membres/photo.jpg`.
2. Dans le formulaire admin, remplissez le champ **Photo** avec `/images/membres/photo.jpg`.

### Q : Comment changer le mot de passe admin ?
Dans `app/hooks/AppDataContext.jsx` :
```js
const login = useCallback((password) => password === 'admin123', []);
```

### Q : Comment réinitialiser toutes les données ?
Effacez le localStorage du navigateur (DevTools → Application → Local Storage → Clear), puis rechargez la page. Les données par défaut seront restaurées.

### Q : Le build échoue avec « useState is not defined » sur un fichier ?
Vous avez probablement oublié `'use client';` en haut du fichier. Tous les composants utilisant des hooks React doivent commencer par cette directive.

### Q : Comment déployer ?
- **Vercel** (recommandé) : `vercel deploy`
- **Netlify** : `netlify deploy --prod`
- **Serveur Node** : `npm run build && npm start` (port 3000 par défaut)

---

## 📜 Licence

© Église de DIEU de la Grâce par la Foi en Christ — Tous droits réservés.

---

> **« Car c'est par la grâce que vous êtes sauvés, par le moyen de la foi, et cela ne vient pas de vous, c'est le don de Dieu. »**
> — Éphésiens 2:8
