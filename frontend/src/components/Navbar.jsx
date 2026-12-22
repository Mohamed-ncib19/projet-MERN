import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';
import { logout } from '../store/authSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const membre = useSelector((state) => state.auth.membre);

  return (
    <header className="navbar">
      <Link to="/" className="marque">Agora</Link>
      <nav>
        <NavLink to="/">Événements</NavLink>
        {membre.role === 'admin' && <NavLink to="/membres">Membres</NavLink>}
        <NavLink to="/profil">Ma carte</NavLink>
        <button className="lien" onClick={() => dispatch(logout())}>Se déconnecter</button>
      </nav>
    </header>
  );
};

export default Navbar;
