import Membre from '../models/Membre.js';
import CarteMembre from '../models/CarteMembre.js';
import Evenement from '../models/Evenement.js';
import Avis from '../models/Avis.js';

const NON_TROUVE = { message: 'Membre introuvable' };

export const listerMembres = async (req, res) => {
  const membres = await Membre.find().sort('nom');
  res.json(membres);
};

export const modifierRole = async (req, res) => {
  // Évite qu'un admin perde ses droits et que le club se retrouve sans admin
  if (req.membre._id.equals(req.params.id)) {
    return res.status(400).json({ message: 'Vous ne pouvez pas changer votre propre rôle' });
  }
  const membre = await Membre.findByIdAndUpdate(
    req.params.id,
    { role: req.body.role },
    { returnDocument: 'after', runValidators: true }
  );
  if (!membre) return res.status(404).json(NON_TROUVE);
  res.json(membre);
};

export const supprimerMembre = async (req, res) => {
  if (req.membre._id.equals(req.params.id)) {
    return res.status(400).json({ message: 'Vous ne pouvez pas supprimer votre propre compte' });
  }
  const membre = await Membre.findByIdAndDelete(req.params.id);
  if (!membre) return res.status(404).json(NON_TROUVE);

  // Nettoyage : sa carte, ses avis et ses participations
  await Promise.all([
    CarteMembre.deleteOne({ membre: membre._id }),
    Avis.deleteMany({ membre: membre._id }),
    Evenement.updateMany({ participants: membre._id }, { $pull: { participants: membre._id } }),
  ]);
  res.status(204).end();
};
