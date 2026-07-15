const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');

menuButton.addEventListener('click', () => {
  const isOpen = header.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

document.querySelectorAll('#site-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    header.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    header.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    menuButton.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 1200 && header.classList.contains('open')) {
    header.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }
});

const resetHorizontalPosition = () => {
  document.documentElement.scrollLeft = 0;
  document.body.scrollLeft = 0;
};

window.addEventListener('load', resetHorizontalPosition);
window.addEventListener('hashchange', () => requestAnimationFrame(resetHorizontalPosition));
window.addEventListener('scroll', resetHorizontalPosition, { passive: true });

const servicePhoto = document.querySelector('#service-photo');
document.querySelectorAll('.service-item').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.service-item.active')?.classList.remove('active');
    button.classList.add('active');
    servicePhoto.style.backgroundPosition = button.dataset.position;
  });
});
