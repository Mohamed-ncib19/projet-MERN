// N'affiche rien s'il n'y a pas de message
const Erreur = ({ message }) => message && <p className="erreur" role="alert">{message}</p>;

export default Erreur;
