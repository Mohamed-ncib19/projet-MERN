import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import api from '../api/axios';
import useFormulaire from '../hooks/useFormulaire';
import { chargerEvenement } from '../store/evenementsSlice';
import Champ from './Champ';
import Erreur from './Erreur';

// atelier vide ({}) = création, atelier avec _id = modification
const FormulaireAtelier = ({ atelier, evenementId, fermer }) => {
  const dispatch = useDispatch();
  const { valeurs, erreur, envoi, changer, soumettre } = useFormulaire(
    { titre: atelier.titre ?? '', animateur: atelier.animateur ?? '', heure: atelier.heure ?? '' },
    async (donnees) => {
      if (atelier._id) await api.put(`/ateliers/${atelier._id}`, donnees);
      else await api.post('/ateliers', { ...donnees, evenement: evenementId });
      dispatch(chargerEvenement(evenementId));
      fermer();
    }
  );

  return (
    <form onSubmit={soumettre}>
      <Champ label="Titre" name="titre" value={valeurs.titre} onChange={changer} required />
      <Champ label="Animateur" name="animateur" value={valeurs.animateur} onChange={changer} required />
      <Champ label="Heure" type="time" name="heure" value={valeurs.heure} onChange={changer} required />
      <Erreur message={erreur} />
      <div className="actions">
        <button disabled={envoi}>Enregistrer l'atelier</button>
        <button type="button" className="lien" onClick={fermer}>Annuler</button>
      </div>
    </form>
  );
};

const Ateliers = ({ executer }) => {
  const { evenement, ateliers } = useSelector((state) => state.evenements.detail);
  const estAdmin = useSelector((state) => state.auth.membre.role === 'admin');
  const [enEdition, setEnEdition] = useState(null); // null = formulaire fermé

  return (
    <section>
      <h2>Ateliers</h2>
      {ateliers.length === 0 && <p className="discret">Le programme n'est pas encore publié.</p>}
      <ul className="lignes">
        {ateliers.map((atelier) => (
          <li key={atelier._id}>
            <strong>{atelier.heure}</strong> {atelier.titre}
            <p className="discret">Animé par {atelier.animateur}</p>
            {estAdmin && (
              <div className="actions">
                <button className="lien" onClick={() => setEnEdition(atelier)}>Modifier</button>
                <button
                  className="lien danger"
                  onClick={() => executer(() => api.delete(`/ateliers/${atelier._id}`))}
                >
                  Supprimer
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>

      {estAdmin && !enEdition && (
        <button className="secondaire" onClick={() => setEnEdition({})}>Ajouter un atelier</button>
      )}
      {enEdition && (
        <FormulaireAtelier
          key={enEdition._id} // une autre clé recrée le formulaire avec les bonnes valeurs
          atelier={enEdition}
          evenementId={evenement._id}
          fermer={() => setEnEdition(null)}
        />
      )}
    </section>
  );
};

export default Ateliers;
