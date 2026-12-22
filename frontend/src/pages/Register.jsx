import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import Champ from '../components/Champ';
import Erreur from '../components/Erreur';
import useFormulaire from '../hooks/useFormulaire';
import { register } from '../store/authSlice';

const Register = () => {
  const dispatch = useDispatch();
  const { valeurs, erreur, envoi, changer, soumettre } = useFormulaire(
    { nom: '', email: '', motDePasse: '' },
    (donnees) => dispatch(register(donnees)).unwrap()
  );

  return (
    <div className="ticket acces">
      <div className="talon">
        <strong>Agora</strong>
        Votre carte de membre est créée dès l'inscription.
      </div>
      <form className="ticket-contenu" onSubmit={soumettre}>
        <h1>Créer un compte</h1>
        <Champ label="Nom complet" name="nom" value={valeurs.nom} onChange={changer} autoComplete="name" required />
        <Champ label="Email" type="email" name="email" value={valeurs.email} onChange={changer} autoComplete="email" required />
        <Champ label="Mot de passe (6 caractères minimum)" type="password" minLength="6" name="motDePasse" value={valeurs.motDePasse} onChange={changer} autoComplete="new-password" required />
        <Erreur message={erreur} />
        <button disabled={envoi}>{envoi ? 'Création…' : 'Créer mon compte'}</button>
        <p>Déjà membre ? <Link to="/login">Se connecter</Link></p>
      </form>
    </div>
  );
};

export default Register;
