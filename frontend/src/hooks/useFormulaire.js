import { useState } from 'react';

// Ce que tous nos formulaires ont en commun : valeurs contrôlées, envoi et erreur.
// "envoyer" est la fonction async propre à chaque formulaire.
const useFormulaire = (valeursInitiales, envoyer) => {
  const [valeurs, setValeurs] = useState(valeursInitiales);
  const [erreur, setErreur] = useState('');
  const [envoi, setEnvoi] = useState(false);

  // [e.target.name] : l'attribut "name" du champ indique la valeur à mettre à jour
  const changer = (e) => setValeurs({ ...valeurs, [e.target.name]: e.target.value });

  const soumettre = async (e) => {
    e.preventDefault(); // empêche le rechargement de la page
    setErreur('');
    setEnvoi(true);
    try {
      await envoyer(valeurs);
    } catch (err) {
      setErreur(err.message);
    }
    setEnvoi(false);
  };

  return { valeurs, setValeurs, erreur, envoi, changer, soumettre };
};

export default useFormulaire;
