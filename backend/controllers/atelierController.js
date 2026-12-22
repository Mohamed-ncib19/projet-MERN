import Atelier from '../models/Atelier.js';
import Evenement from '../models/Evenement.js';

const NON_TROUVE = { message: 'Atelier introuvable' };

// GET /api/ateliers ou GET /api/ateliers?evenement=<id>
export const listerAteliers = async (req, res) => {
  const { evenement } = req.query;
  const ateliers = await Atelier.find(evenement ? { evenement } : {})
    .sort('heure')
    .populate('evenement', 'titre date');
  res.json(ateliers);
};

export const creerAtelier = async (req, res) => {
  const { evenement, titre, animateur, heure } = req.body;
  if (!(await Evenement.exists({ _id: evenement }))) {
    return res.status(404).json({ message: 'Événement introuvable' });
  }
  const atelier = await Atelier.create({ evenement, titre, animateur, heure });
  res.status(201).json(atelier);
};

export const modifierAtelier = async (req, res) => {
  const { titre, animateur, heure } = req.body;
  const atelier = await Atelier.findByIdAndUpdate(
    req.params.id,
    { titre, animateur, heure },
    { returnDocument: 'after', runValidators: true }
  );
  if (!atelier) return res.status(404).json(NON_TROUVE);
  res.json(atelier);
};

export const supprimerAtelier = async (req, res) => {
  const atelier = await Atelier.findByIdAndDelete(req.params.id);
  if (!atelier) return res.status(404).json(NON_TROUVE);
  res.status(204).end();
};
