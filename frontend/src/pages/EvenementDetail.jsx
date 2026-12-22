import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import Ateliers from '../components/Ateliers';
import Avis from '../components/Avis';
import Erreur from '../components/Erreur';
import Ticket from '../components/Ticket';
import { chargerEvenement } from '../store/evenementsSlice';

const EvenementDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { detail, erreur } = useSelector((state) => state.evenements);
  const membre = useSelector((state) => state.auth.membre);
  const [erreurAction, setErreurAction] = useState('');

  useEffect(() => {
    dispatch(chargerEvenement(id));
  }, [dispatch, id]);

  // Lance une requête, puis recharge l'événement pour afficher le résultat
  const executer = async (requete) => {
    setErreurAction('');
    try {
      await requete();
    } catch (err) {
      setErreurAction(err.message);
    }
    dispatch(chargerEvenement(id));
  };

  const supprimer = async () => {
    if (!window.confirm('Supprimer cet événement, ses ateliers et ses avis ?')) return;
    try {
      await api.delete(`/evenements/${id}`);
      navigate('/');
    } catch (err) {
      setErreurAction(err.message);
    }
  };

  if (erreur) return <Erreur message={erreur} />;
  // Le store peut encore contenir l'événement consulté juste avant
  if (detail?.evenement._id !== id) return <p>Chargement de l'événement…</p>;

  const { evenement } = detail;
  const { participants, capacite } = evenement;
  const participe = participants.some((p) => p._id === membre._id);
  const complet = participants.length >= capacite;
  const urlParticipants = `/evenements/${id}/participants`;

  return (
    <>
      <Ticket date={evenement.date}>
        <h1>{evenement.titre}</h1>
        <p>{evenement.lieu}</p>
        <p>{evenement.description}</p>

        <div className="actions">
          {participe ? (
            <button className="secondaire" onClick={() => executer(() => api.delete(urlParticipants))}>
              Annuler ma participation
            </button>
          ) : (
            <button disabled={complet} onClick={() => executer(() => api.post(urlParticipants))}>
              {complet ? 'Complet' : 'Participer'}
            </button>
          )}
          {membre.role === 'admin' && (
            <>
              <Link to={`/evenements/${id}/modifier`}>Modifier</Link>
              <button className="lien danger" onClick={supprimer}>Supprimer</button>
            </>
          )}
        </div>
        <Erreur message={erreurAction} />
      </Ticket>

      <section>
        <h2>Participants ({participants.length} / {capacite})</h2>
        <p>{participants.map((p) => p.nom).join(', ') || 'Soyez la première personne à participer.'}</p>
      </section>

      <div className="colonnes">
        <Ateliers executer={executer} />
        <Avis executer={executer} />
      </div>
    </>
  );
};

export default EvenementDetail;
