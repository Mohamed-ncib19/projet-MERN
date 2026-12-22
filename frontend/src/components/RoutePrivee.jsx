import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

// Protège un groupe de routes : <Outlet /> affiche la page demandée si l'accès est permis
const RoutePrivee = ({ adminRequis = false }) => {
  const membre = useSelector((state) => state.auth.membre);

  if (!membre) return <Navigate to="/login" replace />;
  if (adminRequis && membre.role !== 'admin') return <Navigate to="/" replace />;
  return <Outlet />;
};

export default RoutePrivee;
