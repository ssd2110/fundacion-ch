var btn = document.getElementById('menu-btn');
var menu = document.getElementById('menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  btn.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', String(open));
  btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}

btn.addEventListener('click', function () {
  setMenu(!menu.classList.contains('open'));
});

menu.addEventListener('click', function (e) {
  if (e.target.closest('a')) { setMenu(false); }
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') { setMenu(false); }
});

window.matchMedia('(min-width: 981px)').addEventListener('change', function (e) {
  if (e.matches) { setMenu(false); }
});
