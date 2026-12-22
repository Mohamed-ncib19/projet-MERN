import formaterDate from '../utils/formaterDate';

// Billet d'événement : la date sur le talon, le contenu (children) à droite
const Ticket = ({ date, children }) => (
  <article className="ticket">
    <time className="talon" dateTime={date}>
      <strong>{formaterDate(date, { day: 'numeric' })}</strong>
      {formaterDate(date, { month: 'long' })}
      <span>{formaterDate(date, { year: 'numeric' })}</span>
    </time>
    <div className="ticket-contenu">{children}</div>
  </article>
);

export default Ticket;
