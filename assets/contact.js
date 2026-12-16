// Le site est hébergé sur GitHub Pages (pas de PHP) :
// le message s'ouvre donc dans le logiciel de messagerie du visiteur.
const MON_EMAIL = 'lucaslaborie3@gmail.com'; // à remplacer par ton adresse

const form = document.getElementById('form-contact');
const status = document.getElementById('status');

form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll('input, textarea').forEach(champ => {
    const valide = champ.checkValidity() && champ.value.trim() !== '';
    champ.classList.toggle('error', !valide);
    if (!valide) ok = false;
  });
  if (!ok) {
    status.textContent = 'Remplissez tous les champs avec une adresse e-mail valide.';
    return;
  }
  const { nom, email, objet, message } = Object.fromEntries(new FormData(form));
  const corps = `${message}\n\n${nom} (${email})`;
  location.href = `mailto:${MON_EMAIL}?subject=${encodeURIComponent(objet)}&body=${encodeURIComponent(corps)}`;
  status.textContent = 'Votre messagerie va s’ouvrir avec le message prêt à envoyer.';
});
