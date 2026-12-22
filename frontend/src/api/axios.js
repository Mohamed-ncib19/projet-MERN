import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

// Avant chaque requête : ajouter le jeton s'il existe
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Après chaque réponse : traiter les erreurs à un seul endroit
api.interceptors.response.use(
  (reponse) => reponse,
  (erreur) => {
    // 401 alors qu'on a un jeton : la session a expiré, retour à la connexion
    if (erreur.response?.status === 401 && localStorage.getItem('token')) {
      localStorage.removeItem('token');
      localStorage.removeItem('membre');
      window.location.href = '/login';
    }
    const message = erreur.response?.data?.message || 'Le serveur ne répond pas. Réessayez dans un instant.';
    return Promise.reject(new Error(message));
  }
);

export default api;
