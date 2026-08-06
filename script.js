const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.main-nav a');
const backTop = document.querySelector('.back-top');
const contactForm = document.querySelector('#contactForm');

navToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

window.addEventListener('scroll', () => {
  backTop?.classList.toggle('visible', window.scrollY > 600);

  const current = [...document.querySelectorAll('main section[id]')]
    .reverse()
    .find((section) => window.scrollY >= section.offsetTop - 180);

  navLinks.forEach((link) => {
    const target = link.getAttribute('href');
    link.classList.toggle('active', current ? target === `#${current.id}` : target === '#top');
  });
});

backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

document.querySelector('#year').textContent = new Date().getFullYear();

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = contactForm.querySelector('.form-status');
  status.textContent = 'Prototype : le formulaire sera connecté à WordPress lors de l’intégration.';
  contactForm.reset();
});
