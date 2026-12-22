// Les dates sont enregistrées à minuit UTC : on les affiche donc aussi en UTC
const formaterDate = (date, options = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  new Date(date).toLocaleDateString('fr-FR', { timeZone: 'UTC', ...options });

export default formaterDate;
