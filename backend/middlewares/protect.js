import jwt from 'jsonwebtoken';
import Membre from '../models/Membre.js';

// Vérifie le jeton "Bearer <token>" puis place le membre connecté dans req.membre
const protect = async (req, res, next) => {
  const entete = req.headers.authorization;
  if (!entete?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Accès refusé : jeton manquant' });
  }

  let donnees;
  try {
    donnees = jwt.verify(entete.split(' ')[1], process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: 'Session expirée ou jeton invalide' });
  }

  req.membre = await Membre.findById(donnees.id);
  if (!req.membre) {
    return res.status(401).json({ message: "Ce compte n'existe plus" });
  }
  next();
};

export default protect;
