# Agora, gestion d'un club étudiant

Application web MERN (MongoDB, Express, React, Node.js) qui gère les membres, les événements, les ateliers et les avis d'un club étudiant. Projet du cours MERN, École Polytechnique de Sousse.

- **Site en ligne (Vercel)** : https://agora-club-drab.vercel.app
- **API en ligne (Render)** : https://agora-club-api.onrender.com

## Fonctionnalités

| Visiteur | Membre | Administrateur |
|---|---|---|
| Créer un compte | Voir les événements et leurs ateliers | Tout ce que fait un membre |
| Se connecter | Participer ou annuler sa participation | Créer, modifier et supprimer les événements |
| | Donner, modifier et supprimer son avis | Créer, modifier et supprimer les ateliers |
| | Voir sa carte de membre et ses événements | Changer le rôle d'un membre, supprimer un compte ou un avis |

## Les 5 modèles

| Modèle | Champs principaux | Relation |
|---|---|---|
| `Membre` | nom, email, motDePasse (haché), role | |
| `CarteMembre` | numero, dateAdhesion, membre | 1:1 avec Membre |
| `Evenement` | titre, description, date, lieu, capacite, participants | N:N avec Membre |
| `Atelier` | titre, animateur, heure, evenement | N:1 avec Evenement |
| `Avis` | note, commentaire, membre, evenement | N:1 avec Membre et avec Evenement |

## Organisation du code

```
backend/
  config/        connexion à MongoDB
  models/        les 5 modèles Mongoose
  controllers/   la logique de chaque route
  routes/        les URL et leurs middlewares
  middlewares/   protect (JWT), admin (rôle), erreurs
  server.js      point d'entrée
  seed.js        remplit une base vide
frontend/src/
  api/           instance Axios et intercepteurs
  store/         store Redux : auth et evenements
  hooks/         useFormulaire
  components/    composants réutilisables
  pages/         une page par route
```

## Installation en local

Prérequis : Node.js 20.19 ou plus récent et une base MongoDB (un cluster Atlas gratuit convient).

```bash
# 1. API
cd backend
npm install
cp .env.example .env      # puis remplir les valeurs
npm run seed              # crée l'administrateur et des exemples
npm run dev               # http://localhost:5000

# 2. Front, dans un second terminal
cd frontend
npm install
cp .env.example .env
npm run dev               # http://localhost:5173
```

### Variables d'environnement

| Fichier | Variable | Rôle |
|---|---|---|
| `backend/.env` | `PORT` | Port local de l'API (Render fournit le sien) |
| | `MONGO_URI` | Adresse de la base, avec son nom à la fin (`/agora`) |
| | `JWT_SECRET` | Clé qui signe les jetons |
| | `CLIENT_URL` | Adresse du front autorisée par CORS, sans `/` à la fin |
| | `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Compte administrateur créé par `npm run seed` |
| `frontend/.env` | `VITE_API_URL` | Adresse de l'API, avec `/api` à la fin |

Pour générer un `JWT_SECRET` :

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Routes de l'API

Toutes les routes exigent l'en-tête `Authorization: Bearer <token>`, sauf `register` et `login`.

| Méthode | URL | Accès | Succès |
|---|---|---|---|
| POST | `/api/auth/register` | public | 201 |
| POST | `/api/auth/login` | public | 200 |
| GET | `/api/auth/profil` | membre | 200 |
| GET | `/api/evenements`, `/api/evenements/:id` | membre | 200 |
| POST | `/api/evenements` | admin | 201 |
| PUT | `/api/evenements/:id` | admin | 200 |
| DELETE | `/api/evenements/:id` | admin | 204 |
| POST, DELETE | `/api/evenements/:id/participants` | membre | 200 |
| GET | `/api/ateliers?evenement=<id>` | membre | 200 |
| POST | `/api/ateliers` | admin | 201 |
| PUT, DELETE | `/api/ateliers/:id` | admin | 200, 204 |
| GET | `/api/avis?evenement=<id>` | membre | 200 |
| POST | `/api/avis` | participant | 201 |
| PUT | `/api/avis/:id` | auteur | 200 |
| DELETE | `/api/avis/:id` | auteur ou admin | 204 |
| GET | `/api/membres` | admin | 200 |
| PUT, DELETE | `/api/membres/:id` | admin | 200, 204 |

Codes d'erreur : 400 (données invalides), 401 (non connecté), 403 (droits insuffisants), 404 (introuvable), 409 (doublon ou événement complet).

## Déploiement

1. **MongoDB Atlas** : créer un cluster gratuit M0 et un utilisateur de base de données. Dans *Network Access*, autoriser `0.0.0.0/0`, car l'adresse IP de Render change. Copier l'adresse de connexion et ajouter `/agora` avant le `?`.
2. **Remplir la base** : mettre cette adresse dans `backend/.env`, choisir un vrai `ADMIN_PASSWORD`, puis lancer `npm run seed` une fois depuis son ordinateur.
3. **Render** : *New > Web Service*, choisir le dépôt GitHub.
   - Root Directory : `backend`
   - Build Command : `npm install`
   - Start Command : `npm start`
   - Variables : `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (à corriger après l'étape 4)
4. **Vercel** : *Add New > Project*, choisir le même dépôt.
   - Root Directory : `frontend`
   - Variable : `VITE_API_URL` = `https://<votre-api>.onrender.com/api`
5. **Retour sur Render** : mettre l'adresse Vercel exacte dans `CLIENT_URL`, sans `/` à la fin.

Sur l'offre gratuite, Render met l'API en veille après une période sans visite. La première requête peut alors prendre environ une minute : ouvrir l'adresse de l'API quelques minutes avant une démonstration.
