import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import Champ from '../components/Champ';
import Erreur from '../components/Erreur';
import useFormulaire from '../hooks/useFormulaire';
import { login } from '../store/authSlice';

const Login = () => {
  const dispatch = useDispatch();
  // unwrap() relance l'erreur du thunk pour que useFormulaire puisse l'afficher
  const { valeurs, erreur, envoi, changer, soumettre } = useFormulaire(
    { email: '', motDePasse: '' },
    (donnees) => dispatch(login(donnees)).unwrap()
  );

  return (
    <div className="ticket acces">
      <div className="talon">
        <strong>Agora</strong>
        Les événements du club étudiant, vos places et vos ateliers.
      </div>
      <form className="ticket-contenu" onSubmit={soumettre}>
        <h1>Connexion</h1>
        <Champ label="Email" type="email" name="email" value={valeurs.email} onChange={changer} autoComplete="email" required />
        <Champ label="Mot de passe" type="password" name="motDePasse" value={valeurs.motDePasse} onChange={changer} autoComplete="current-password" required />
        <Erreur message={erreur} />
        <button disabled={envoi}>{envoi ? 'Connexion…' : 'Se connecter'}</button>
        <p>Pas encore membre ? <Link to="/register">Créer un compte</Link></p>
      </form>
    </div>
  );
};

export default Login;
