import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Erreur from '../components/Erreur';
import Ticket from '../components/Ticket';
import formaterDate from '../utils/formaterDate';

// Ces données ne servent qu'ici : un état local suffit, pas besoin du store
const Profil = () => {
  const [profil, setProfil] = useState(null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    api
      .get('/auth/profil')
      .then(({ data }) => setProfil(data))
      .catch((err) => setErreur(err.message));
  }, []);

  if (erreur) return <Erreur message={erreur} />;
  if (!profil) return <p>Chargement de votre carte…</p>;

  const { carte, evenements } = profil;

  return (
    <>
      <h1>Ma carte</h1>
      <div className="carte">
        <p className="carte-club">Agora</p>
        <p className="carte-nom">{carte.membre.nom}</p>
        <p>{carte.membre.email}</p>
        <p className="carte-pied">
          <span>N° {carte.numero}</span>
          <span>{carte.membre.role === 'admin' ? 'Administrateur' : 'Membre'} depuis le {formaterDate(carte.dateAdhesion)}</span>
        </p>
      </div>

      <h2>Mes événements</h2>
      {evenements.length === 0 && (
        <p>Vous ne participez à aucun événement. <Link to="/">Voir les événements</Link></p>
      )}
      {evenements.map((evenement) => (
        <Ticket key={evenement._id} date={evenement.date}>
          <h3><Link to={`/evenements/${evenement._id}`}>{evenement.titre}</Link></h3>
          <p>{evenement.lieu}</p>
        </Ticket>
      ))}
    </>
  );
};

export default Profil;
