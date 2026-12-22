import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Erreur from '../components/Erreur';
import Ticket from '../components/Ticket';
import { chargerEvenements } from '../store/evenementsSlice';

const Evenements = () => {
  const dispatch = useDispatch();
  const { liste, chargement, erreur } = useSelector((state) => state.evenements);
  const membre = useSelector((state) => state.auth.membre);

  useEffect(() => {
    dispatch(chargerEvenements());
  }, [dispatch]);

  return (
    <>
      <div className="entete">
        <h1>Événements du club</h1>
        {membre.role === 'admin' && (
          <Link to="/evenements/nouveau" className="bouton">Créer un événement</Link>
        )}
      </div>

      <Erreur message={erreur} />
      {chargement && liste.length === 0 && <p>Chargement des événements…</p>}
      {!chargement && !erreur && liste.length === 0 && <p>Aucun événement prévu pour le moment.</p>}

      {liste.map((evenement) => (
        <Ticket key={evenement._id} date={evenement.date}>
          <h2><Link to={`/evenements/${evenement._id}`}>{evenement.titre}</Link></h2>
          <p>{evenement.lieu}</p>
          <p className="discret">
            {evenement.participants.length} / {evenement.capacite} places prises
            {evenement.participants.some((p) => p._id === membre._id) && (
              <span className="badge">Vous participez</span>
            )}
          </p>
        </Ticket>
      ))}
    </>
  );
};

export default Evenements;
