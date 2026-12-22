export const routeIntrouvable = (req, res) => {
  res.status(404).json({ message: `Route introuvable : ${req.originalUrl}` });
};

// Express reconnaît un middleware d'erreur à ses 4 paramètres.
// Avec Express 5, une erreur dans un contrôleur async arrive ici automatiquement.
export const gestionErreurs = (err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: messages.join('. ') });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Identifiant ou valeur invalide' });
  }
  // 11000 = code MongoDB pour un doublon sur un champ unique
  if (err.code === 11000) {
    const message = err.keyPattern.email ? 'Cet email est déjà utilisé' : 'Cet élément existe déjà';
    return res.status(409).json({ message });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Le corps de la requête doit être un JSON valide' });
  }
  console.error(err);
  res.status(500).json({ message: 'Erreur interne du serveur' });
};
