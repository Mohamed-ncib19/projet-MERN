# Agora : rapport de projet MERN

**Étudiant(e)** : _à compléter_
**Enseignant** : Dr. Abdelweheb GUEDDES, École Polytechnique de Sousse

| Livrable | Lien |
|---|---|
| Dépôt GitHub | https://github.com/Mohamed-ncib19/projet-MERN |
| Site (Vercel) | https://agora-club-drab.vercel.app |
| API (Render) | https://agora-club-api.onrender.com |

## 1. Sujet

Agora gère la vie d'un club étudiant. Les membres créent un compte, reçoivent une carte de membre, participent aux événements et donnent leur avis. Les administrateurs gèrent les événements, les ateliers et les comptes.

## 2. Architecture

```
Navigateur                 Render                          MongoDB Atlas
React + Redux   -- HTTPS --> API Express   -- Mongoose -->  base "agora"
(Vercel)        <-- JSON --  (Node.js)     <-- documents -- (cluster M0)
```

Chemin d'une requête, par exemple quand un membre clique sur « Participer » :

1. Le composant `EvenementDetail` appelle `api.post('/evenements/:id/participants')`.
2. L'intercepteur Axios ajoute l'en-tête `Authorization: Bearer <token>`.
3. Express trouve la route, puis le middleware `protect` vérifie le jeton et place le membre dans `req.membre`.
4. Le contrôleur `participer` vérifie les places, ajoute le membre et enregistre l'événement.
5. Le composant relance `chargerEvenement(id)` : le store Redux est mis à jour et React réaffiche la page.

Si une étape échoue côté serveur, le middleware `gestionErreurs` renvoie un code HTTP adapté et un message en français, que l'interface affiche.

## 3. Les 5 modèles

| Modèle | Champs | Relation |
|---|---|---|
| `Membre` | nom, email (unique), motDePasse (haché), role | |
| `CarteMembre` | numero, dateAdhesion, membre | 1:1 avec Membre (`unique: true`) |
| `Evenement` | titre, description, date, lieu, capacite, participants | N:N avec Membre |
| `Atelier` | titre, animateur, heure, evenement | N:1 avec Evenement |
| `Avis` | note de 1 à 5, commentaire, membre, evenement | N:1 avec Membre et avec Evenement |

La relation N:N est un tableau d'ObjectIds dans `Evenement` :

```js
participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Membre' }]
```

Elle se lit dans les deux sens :

- les participants d'un événement : `Evenement.findById(id).populate('participants', 'nom')`
- les événements d'un membre : `Evenement.find({ participants: membre._id })`

## 4. Sécurité

- **Mots de passe** : hachés avec bcrypt dans un hook `pre('save')`. Le champ est en `select: false`, donc absent des réponses de l'API.
- **JWT** : signé avec `JWT_SECRET`, valable un jour. Il contient seulement l'identifiant du membre.
- **`protect`** : renvoie 401 si le jeton est absent, invalide ou expiré. Il relit le membre dans la base, donc un changement de rôle s'applique tout de suite.
- **`admin`** : renvoie 403 si le membre n'est pas administrateur. Masquer un bouton dans React ne protège rien, c'est l'API qui décide.
- **Inscription** : le rôle envoyé par le client est ignoré. Le premier administrateur est créé par `npm run seed`.

## 5. Techniques React utilisées

| Technique du cours | Où dans le code |
|---|---|
| Composants réutilisables, props, `children` | `Champ`, `Erreur`, `Ticket` |
| `useState`, `useEffect` | `Profil`, `Membres`, `EvenementDetail` |
| Hook personnalisé | `useFormulaire` |
| Formulaires contrôlés | `Login`, `Register`, `EvenementForm`, ateliers, avis |
| Routage, paramètres d'URL, routes protégées | `App`, `RoutePrivee` |
| État global (Redux Toolkit) | `authSlice`, `evenementsSlice` |
| Appels asynchrones | `createAsyncThunk`, `async/await`, `Promise.all` |
| Axios et intercepteurs | `api/axios.js` |
| Gestion de session | `localStorage`, `authSlice` |
| Affichage conditionnel | boutons selon le rôle, la participation et les places |

Le store contient seulement ce que plusieurs composants partagent : la session et les événements. Les pages `Profil` et `Membres` gardent leurs données dans un état local, car elles sont seules à s'en servir.

## 6. Captures d'écran

**Connexion**
![Page de connexion](captures/01-connexion.png)

**Inscription**
![Page d'inscription](captures/02-inscription.png)

**Liste des événements**
![Liste des événements](captures/03-evenements.png)

**Un événement vu par un membre : participants, ateliers et avis**
![Détail d'un événement pour un membre](captures/04-evenement-membre.png)

**Carte de membre et événements du membre**
![Carte de membre](captures/05-carte-membre.png)

**Création d'un événement (administrateur)**
![Formulaire de création d'un événement](captures/06-formulaire-evenement.png)

**Le même écran d'événement vu par un administrateur**
![Détail d'un événement pour un administrateur](captures/07-evenement-admin.png)

**Gestion des membres (administrateur)**
![Gestion des membres](captures/08-membres.png)

## 7. Limites connues

- Si deux personnes prennent la dernière place exactement au même moment, l'événement peut dépasser sa capacité d'une place. Il faudrait vérifier la capacité et ajouter le membre dans une seule requête MongoDB.
- Le jeton est dans le `localStorage` : c'est simple, mais un script malveillant injecté dans la page pourrait le lire. Un cookie `httpOnly` serait plus sûr.
- Il n'y a pas de réinitialisation du mot de passe par email.
