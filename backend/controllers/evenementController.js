import Evenement from '../models/Evenement.js';
import Atelier from '../models/Atelier.js';
import Avis from '../models/Avis.js';

const NON_TROUVE = { message: 'Événement introuvable' };

export const listerEvenements = async (req, res) => {
  const evenements = await Evenement.find().sort('date').populate('participants', 'nom');
  res.json(evenements);
};

export const obtenirEvenement = async (req, res) => {
  const evenement = await Evenement.findById(req.params.id).populate('participants', 'nom');
  if (!evenement) return res.status(404).json(NON_TROUVE);
  res.json(evenement);
};

export const creerEvenement = async (req, res) => {
  const { titre, description, date, lieu, capacite } = req.body;
  const evenement = await Evenement.create({ titre, description, date, lieu, capacite });
  res.status(201).json(evenement);
};

export const modifierEvenement = async (req, res) => {
  const { titre, description, date, lieu, capacite } = req.body;
  const evenement = await Evenement.findByIdAndUpdate(
    req.params.id,
    { titre, description, date, lieu, capacite },
    { returnDocument: 'after', runValidators: true }
  );
  if (!evenement) return res.status(404).json(NON_TROUVE);
  res.json(evenement);
};

export const supprimerEvenement = async (req, res) => {
  const evenement = await Evenement.findByIdAndDelete(req.params.id);
  if (!evenement) return res.status(404).json(NON_TROUVE);

  // Les ateliers et les avis n'ont plus de sens sans leur événement
  await Promise.all([
    Atelier.deleteMany({ evenement: evenement._id }),
    Avis.deleteMany({ evenement: evenement._id }),
  ]);
  res.status(204).end();
};

// Ajoute le membre connecté aux participants
export const participer = async (req, res) => {
  const evenement = await Evenement.findById(req.params.id);
  if (!evenement) return res.status(404).json(NON_TROUVE);

  if (evenement.participants.includes(req.membre._id)) {
    return res.status(409).json({ message: 'Vous participez déjà à cet événement' });
  }
  if (evenement.participants.length >= evenement.capacite) {
    return res.status(409).json({ message: 'Cet événement est complet' });
  }

  // addToSet et non push : pas de doublon, même en cas de double clic
  evenement.participants.addToSet(req.membre._id);
  await evenement.save();
  res.json(evenement);
};

// Retire le membre connecté des participants
export const annulerParticipation = async (req, res) => {
  const evenement = await Evenement.findByIdAndUpdate(
    req.params.id,
    { $pull: { participants: req.membre._id } },
    { returnDocument: 'after' }
  );
  if (!evenement) return res.status(404).json(NON_TROUVE);
  res.json(evenement);
};
