# Église de DIEU de la Grâce par la Foi en Christ

Site web officiel de l'église en **Next.js 14 (App Router)**.

## 🚀 Démarrage rapide

```bash
npm install
npm run dev
```

Puis ouvrez [http://localhost:3000](http://localhost:3000)

## 🔐 Administration

- URL : `/admin` ou `/admin/login`
- Mot de passe : `admin123`

## 📁 Structure

```
app/
├── page.js                 Accueil
├── video/                  Vidéos
├── membres/                Liste + Quiz
│   └── [id]/               Profil membre
├── admin/                  Administration
│   ├── evenements/         CRUD événements
│   ├── membres/            CRUD membres + CSV
│   └── quiz/               CRUD quiz + résultats
├── components/             Composants réutilisables
├── hooks/                  Context global
├── data/                   Données par défaut
├── utils/                  Helpers
└── styles/                 Variables CSS
```

Voir **DOCUMENTATION.md** pour la documentation complète.
