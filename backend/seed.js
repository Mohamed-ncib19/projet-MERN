// Remplit une base vide : un administrateur, des événements et des ateliers.
// Utilisation : npm run seed
import 'dotenv/config';
import mongoose from 'mongoose';
import connecterDB from './config/db.js';
import Membre from './models/Membre.js';
import CarteMembre from './models/CarteMembre.js';
import Evenement from './models/Evenement.js';
import Atelier from './models/Atelier.js';

const dansJours = (n) => new Date(Date.now() + n * 24 * 60 * 60 * 1000);

const remplir = async () => {
  const admin = await Membre.create({
    nom: 'Administrateur',
    email: process.env.ADMIN_EMAIL,
    motDePasse: process.env.ADMIN_PASSWORD,
    role: 'admin',
  });
  await CarteMembre.create({ membre: admin._id, numero: 'AG-ADMIN' });

  const [hackathon, soiree] = await Evenement.create([
    {
      titre: 'Hackathon Web 24h',
      description: 'Une nuit pour créer une application web en équipe, du premier croquis à la mise en ligne.',
      date: dansJours(14),
      lieu: 'Bloc B, salle 204',
      capacite: 40,
    },
    {
      titre: 'Soirée jeux de société',
      description: 'Une pause avant les examens. Apportez vos jeux, le club apporte le thé.',
      date: dansJours(21),
      lieu: 'Foyer étudiant',
      capacite: 25,
    },
    {
      titre: 'Visite de chantier solaire',
      description: 'Découverte d’une installation photovoltaïque avec l’équipe qui la construit.',
      date: dansJours(35),
      lieu: 'Départ devant le portail principal',
      capacite: 15,
    },
  ]);

  await Atelier.create([
    { evenement: hackathon._id, titre: 'Prendre en main Git à plusieurs', animateur: 'Sarra', heure: '10:00' },
    { evenement: hackathon._id, titre: 'Construire une API avec Express', animateur: 'Youssef', heure: '14:00' },
    { evenement: soiree._id, titre: 'Initiation aux échecs', animateur: 'Ines', heure: '18:30' },
  ]);
};

await connecterDB();
if (await Membre.exists({})) {
  console.log('La base contient déjà des membres : rien à faire');
} else {
  await remplir();
  console.log('Base remplie');
}
await mongoose.disconnect();
