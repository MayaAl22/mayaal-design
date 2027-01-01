const menu_button = document.querySelector('#menu-button');
const header_nav = document.querySelector('header > nav');
const desktop_menu = window.matchMedia('(min-width: 1133px)');

function setMenuOpen(isOpen) {
  header_nav.style.display = isOpen ? 'block' : 'none';
  menu_button.setAttribute('aria-expanded', String(isOpen));
  menu_button.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
}

function syncMenuToViewport() {
  setMenuOpen(desktop_menu.matches);
}

syncMenuToViewport();
window.addEventListener('resize', syncMenuToViewport);
menu_button.addEventListener('click', () => {
  setMenuOpen(menu_button.getAttribute('aria-expanded') === 'false');
});
