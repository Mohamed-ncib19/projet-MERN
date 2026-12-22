import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import Champ from '../components/Champ';
import Erreur from '../components/Erreur';
import useFormulaire from '../hooks/useFormulaire';

// Sert à créer (/evenements/nouveau) et à modifier (/evenements/:id/modifier)
const EvenementForm = () => {
  const { id } = useParams(); // undefined en création
  const navigate = useNavigate();
  const [erreurChargement, setErreurChargement] = useState('');

  const { valeurs, setValeurs, erreur, envoi, changer, soumettre } = useFormulaire(
    { titre: '', description: '', date: '', lieu: '', capacite: 20 },
    async (donnees) => {
      const { data } = id
        ? await api.put(`/evenements/${id}`, donnees)
        : await api.post('/evenements', donnees);
      navigate(`/evenements/${data._id}`);
    }
  );

  // En modification : remplir le formulaire avec l'événement existant
  useEffect(() => {
    if (!id) return;
    api
      .get(`/evenements/${id}`)
      .then(({ data }) => setValeurs({ ...data, date: data.date.slice(0, 10) })) // garde AAAA-MM-JJ
      .catch((err) => setErreurChargement(err.message));
  }, [id, setValeurs]);

  if (erreurChargement) return <Erreur message={erreurChargement} />;

  return (
    <form className="etroit" onSubmit={soumettre}>
      <h1>{id ? "Modifier l'événement" : 'Créer un événement'}</h1>
      <Champ label="Titre" name="titre" value={valeurs.titre} onChange={changer} required />
      <Champ label="Description" type="textarea" name="description" value={valeurs.description} onChange={changer} required />
      <Champ label="Date" type="date" name="date" value={valeurs.date} onChange={changer} required />
      <Champ label="Lieu" name="lieu" value={valeurs.lieu} onChange={changer} required />
      <Champ label="Nombre de places" type="number" min="1" name="capacite" value={valeurs.capacite} onChange={changer} required />
      <Erreur message={erreur} />
      <div className="actions">
        <button disabled={envoi}>{id ? 'Enregistrer les modifications' : "Créer l'événement"}</button>
        <button type="button" className="lien" onClick={() => navigate(-1)}>Annuler</button>
      </div>
    </form>
  );
};

export default EvenementForm;
