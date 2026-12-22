import { useDispatch, useSelector } from 'react-redux';
import api from '../api/axios';
import useFormulaire from '../hooks/useFormulaire';
import { chargerEvenement } from '../store/evenementsSlice';
import Champ from './Champ';
import Erreur from './Erreur';

// monAvis est undefined si le membre n'a pas encore donné son avis
const FormulaireAvis = ({ monAvis, evenementId }) => {
  const dispatch = useDispatch();
  const { valeurs, erreur, envoi, changer, soumettre } = useFormulaire(
    { note: monAvis?.note ?? 5, commentaire: monAvis?.commentaire ?? '' },
    async (donnees) => {
      if (monAvis) await api.put(`/avis/${monAvis._id}`, donnees);
      else await api.post('/avis', { ...donnees, evenement: evenementId });
      dispatch(chargerEvenement(evenementId));
    }
  );

  return (
    <form onSubmit={soumettre}>
      <Champ label="Note sur 5" type="number" min="1" max="5" name="note" value={valeurs.note} onChange={changer} required />
      <Champ label="Commentaire" type="textarea" name="commentaire" value={valeurs.commentaire} onChange={changer} required />
      <Erreur message={erreur} />
      <button disabled={envoi}>{monAvis ? 'Modifier mon avis' : 'Publier mon avis'}</button>
    </form>
  );
};

const Avis = ({ executer }) => {
  const { evenement, avis } = useSelector((state) => state.evenements.detail);
  const membre = useSelector((state) => state.auth.membre);

  const participe = evenement.participants.some((p) => p._id === membre._id);
  const monAvis = avis.find((a) => a.membre._id === membre._id);

  return (
    <section>
      <h2>Avis</h2>
      {avis.length === 0 && <p className="discret">Aucun avis pour le moment.</p>}
      <ul className="lignes">
        {avis.map((a) => (
          <li key={a._id}>
            <strong>{a.membre.nom}</strong>{' '}
            <span className="etoiles" role="img" aria-label={`${a.note} sur 5`}>
              {'★'.repeat(a.note)}{'☆'.repeat(5 - a.note)}
            </span>
            <p>{a.commentaire}</p>
            {(a._id === monAvis?._id || membre.role === 'admin') && (
              <button className="lien danger" onClick={() => executer(() => api.delete(`/avis/${a._id}`))}>
                Supprimer
              </button>
            )}
          </li>
        ))}
      </ul>

      {participe ? (
        <FormulaireAvis key={monAvis?._id} monAvis={monAvis} evenementId={evenement._id} />
      ) : (
        <p className="discret">Participez à l'événement pour donner votre avis.</p>
      )}
    </section>
  );
};

export default Avis;
