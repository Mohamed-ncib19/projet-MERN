// À placer après protect : laisse passer uniquement les administrateurs
const admin = (req, res, next) => {
  if (req.membre.role !== 'admin') {
    return res.status(403).json({ message: 'Action réservée aux administrateurs' });
  }
  next();
};

export default admin;
