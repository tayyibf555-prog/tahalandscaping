const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');

menuButton.addEventListener('click', () => {
  const isOpen = header.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('#site-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    header.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const servicePhoto = document.querySelector('#service-photo');
document.querySelectorAll('.service-item').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.service-item.active')?.classList.remove('active');
    button.classList.add('active');
    servicePhoto.style.backgroundPosition = button.dataset.position;
  });
});
