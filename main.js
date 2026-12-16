// Menu mobile
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  burger.setAttribute('aria-expanded', menu.classList.toggle('open'));
});
// Lien de la page actuelle mis en avant
const page = location.pathname.split('/').pop() || 'index.html';
menu.querySelectorAll('a').forEach(a => {
  if (a.getAttribute('href').endsWith(page)) a.setAttribute('aria-current', 'page');
});
// Année du pied de page
document.getElementById('year').textContent = new Date().getFullYear();
