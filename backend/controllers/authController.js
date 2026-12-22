import jwt from 'jsonwebtoken';
import Membre from '../models/Membre.js';
import CarteMembre from '../models/CarteMembre.js';
import Evenement from '../models/Evenement.js';

// Réponse commune à register et login : le jeton + le membre (sans mot de passe)
const creerSession = ({ _id, nom, email, role }) => ({
  token: jwt.sign({ id: _id }, process.env.JWT_SECRET, { expiresIn: '1d' }),
  membre: { _id, nom, email, role },
});

export const register = async (req, res) => {
  // Le rôle n'est pas lu ici : sinon n'importe qui pourrait s'inscrire comme admin
  const { nom, email, motDePasse } = req.body ?? {};
  const membre = await Membre.create({ nom, email, motDePasse });

  const numero = `AG-${membre._id.toString().slice(-6).toUpperCase()}`;
  await CarteMembre.create({ membre: membre._id, numero });

  res.status(201).json(creerSession(membre));
};

export const login = async (req, res) => {
  const { email, motDePasse } = req.body ?? {};
  if (!email || !motDePasse) {
    return res.status(400).json({ message: 'Email et mot de passe obligatoires' });
  }

  const membre = await Membre.findOne({ email }).select('+motDePasse');
  if (!membre || !(await membre.verifierMotDePasse(motDePasse))) {
    return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
  }
  res.json(creerSession(membre));
};

// Profil du membre connecté : sa carte (1:1) et ses événements (N:N)
export const profil = async (req, res) => {
  const [carte, evenements] = await Promise.all([
    CarteMembre.findOne({ membre: req.membre._id }).populate('membre', 'nom email role'),
    Evenement.find({ participants: req.membre._id }).sort('date'),
  ]);
  res.json({ carte, evenements });
};
