import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import api from '../api/axios';
import Erreur from '../components/Erreur';

const Membres = () => {
  const moi = useSelector((state) => state.auth.membre);
  const [membres, setMembres] = useState([]);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    api
      .get('/membres')
      .then(({ data }) => setMembres(data))
      .catch((err) => setErreur(err.message));
  }, []);

  const changerRole = async (membre) => {
    const role = membre.role === 'admin' ? 'membre' : 'admin';
    try {
      const { data } = await api.put(`/membres/${membre._id}`, { role });
      // map crée un nouveau tableau où seul le membre modifié est remplacé
      setMembres(membres.map((m) => (m._id === data._id ? data : m)));
    } catch (err) {
      setErreur(err.message);
    }
  };

  const supprimer = async (membre) => {
    if (!window.confirm(`Supprimer le compte de ${membre.nom} ?`)) return;
    try {
      await api.delete(`/membres/${membre._id}`);
      setMembres(membres.filter((m) => m._id !== membre._id));
    } catch (err) {
      setErreur(err.message);
    }
  };

  return (
    <>
      <h1>Membres du club</h1>
      <Erreur message={erreur} />
      <div className="tableau">
        <table>
          <thead>
            <tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {membres.map((membre) => (
              <tr key={membre._id}>
                <td>{membre.nom}</td>
                <td>{membre.email}</td>
                <td>{membre.role === 'admin' ? 'Administrateur' : 'Membre'}</td>
                <td>
                  {membre._id === moi._id ? (
                    'Votre compte'
                  ) : (
                    <div className="actions">
                      <button className="lien" onClick={() => changerRole(membre)}>
                        {membre.role === 'admin' ? 'Retirer le rôle admin' : 'Nommer admin'}
                      </button>
                      <button className="lien danger" onClick={() => supprimer(membre)}>Supprimer</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Membres;
