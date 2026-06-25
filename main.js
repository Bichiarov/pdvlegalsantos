const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const actions = document.querySelector('.header-actions');

if (menu) {
  menu.addEventListener('click', () => {
    const opened = document.body.classList.toggle('menu-open');
    menu.setAttribute('aria-expanded', String(opened));
  });
}
