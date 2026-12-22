import Avis from '../models/Avis.js';
import Evenement from '../models/Evenement.js';

const NON_TROUVE = { message: 'Avis introuvable' };

// GET /api/avis ou GET /api/avis?evenement=<id>
export const listerAvis = async (req, res) => {
  const { evenement } = req.query;
  const avis = await Avis.find(evenement ? { evenement } : {})
    .sort('-createdAt')
    .populate('membre', 'nom');
  res.json(avis);
};

export const creerAvis = async (req, res) => {
  const { evenement, note, commentaire } = req.body;
  const participe = await Evenement.exists({ _id: evenement, participants: req.membre._id });
  if (!participe) {
    return res.status(403).json({ message: 'Seuls les participants peuvent donner un avis' });
  }
  const avis = await Avis.create({ evenement, membre: req.membre._id, note, commentaire });
  res.status(201).json(avis);
};

// Un membre modifie uniquement son propre avis
export const modifierAvis = async (req, res) => {
  const avis = await Avis.findById(req.params.id);
  if (!avis) return res.status(404).json(NON_TROUVE);
  if (!avis.membre.equals(req.membre._id)) {
    return res.status(403).json({ message: "Cet avis n'est pas le vôtre" });
  }

  avis.note = req.body.note;
  avis.commentaire = req.body.commentaire;
  await avis.save();
  res.json(avis);
};

// L'auteur ou un administrateur peut supprimer un avis
export const supprimerAvis = async (req, res) => {
  const avis = await Avis.findById(req.params.id);
  if (!avis) return res.status(404).json(NON_TROUVE);
  if (!avis.membre.equals(req.membre._id) && req.membre.role !== 'admin') {
    return res.status(403).json({ message: "Cet avis n'est pas le vôtre" });
  }

  await avis.deleteOne();
  res.status(204).end();
};
