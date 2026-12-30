const menu = document.getElementById('menu');
const links = document.getElementById('links');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  links.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
for (const link of document.querySelectorAll('.langs a')) {
  const update = () => { link.hash = location.hash; };
  update();
  window.addEventListener('hashchange', update);
}
