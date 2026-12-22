import { Link } from 'react-router-dom';

const PageIntrouvable = () => (
  <>
    <h1>Cette page n'existe pas</h1>
    <p><Link to="/">Voir les événements du club</Link></p>
  </>
);

export default PageIntrouvable;
