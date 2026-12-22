// Champ de formulaire réutilisable : ...props transmet name, value, onChange, required, etc.
const Champ = ({ label, type = 'text', ...props }) => (
  <label className="champ">
    {label}
    {type === 'textarea' ? <textarea rows="4" {...props} /> : <input type={type} {...props} />}
  </label>
);

export default Champ;
