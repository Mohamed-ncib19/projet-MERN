import 'dotenv/config'; // charge .env dans process.env, avant tout le reste
import express from 'express';
import cors from 'cors';
import connecterDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import evenementRoutes from './routes/evenementRoutes.js';
import atelierRoutes from './routes/atelierRoutes.js';
import avisRoutes from './routes/avisRoutes.js';
import membreRoutes from './routes/membreRoutes.js';
import { routeIntrouvable, gestionErreurs } from './middlewares/erreurs.js';

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL })); // seul notre front peut appeler l'API
app.use(express.json()); // transforme le JSON reçu en req.body

app.get('/', (req, res) => res.json({ message: 'API Agora en ligne' }));

app.use('/api/auth', authRoutes);
app.use('/api/evenements', evenementRoutes);
app.use('/api/ateliers', atelierRoutes);
app.use('/api/avis', avisRoutes);
app.use('/api/membres', membreRoutes);

// Toujours en dernier : ils traitent ce que les routes n'ont pas géré
app.use(routeIntrouvable);
app.use(gestionErreurs);

const PORT = process.env.PORT || 5000;

await connecterDB();
app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`));
