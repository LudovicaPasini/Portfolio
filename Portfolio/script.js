// =====================
// SEZIONE: MENU
// =====================
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// =====================
// SEZIONE: SCROLL / SEZIONI
// =====================
const sections = document.querySelectorAll('section');

// =====================
// SEZIONE: FORM
// =====================
const form = document.querySelector('.contact-form');

// 1) MENU MOBILE (apri/chiudi)
navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.classList.toggle('active', isOpen);
});

// 2) CHIUDI MENU se clicchi fuori
document.addEventListener('click', (event) => {
  const isOpen = navMenu.classList.contains('open');
  const clickedInside = navMenu.contains(event.target) || navToggle.contains(event.target);
  if (!isOpen || clickedInside) return;
  navMenu.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.classList.remove('active');
});

// 3) CHIUDI MENU dopo click su un link
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.classList.remove('active');
  });
});

// 4) LINK ATTIVO durante lo scroll
function highlightLink() {
  let currentId = '';
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom >= 120) {
      currentId = section.id;
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
}

window.addEventListener('scroll', highlightLink);
window.addEventListener('load', highlightLink);

// 5) ANIMAZIONI on-scroll (reveal + slide-up)
const main = document.getElementById('main');
const elements = main ? main.querySelectorAll('*') : [];

elements.forEach((el) => {
  el.classList.add('reveal', 'slide-up');
});

const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible', 'in-view');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

elements.forEach((el) => observer.observe(el));

// 6) FORM: validazione semplice
function setError(fieldId, message) {
  document.getElementById(`${fieldId}-error`).textContent = message;
}

form.addEventListener('submit', (event) => {
  event.preventDefault(); // blocca invio reale
  const name = form.name.value.trim(); // nome inserito
  const email = form.email.value.trim(); // email inserita
  const message = form.message.value.trim(); // messaggio inserito

  let ok = true; // flag di validazione

  if (!name) { // nome vuoto
    setError('name', 'Inserisci il tuo nome.');
    ok = false;
  } else {
    setError('name', '');
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); // controllo email
  if (!emailOk) { // email non valida
    setError('email', 'Inserisci un\'email valida.');
    ok = false;
  } else {
    setError('email', '');
  }

  if (message.length < 10) { // messaggio troppo corto
    setError('message', 'Il messaggio deve avere almeno 10 caratteri.');
    ok = false;
  } else {
    setError('message', '');
  }

  const success = form.querySelector('.form-success'); // area messaggio successo
  if (ok) { // tutto valido
    success.textContent = 'Messaggio inviato! Ti risponderò presto.';
    form.reset(); // svuota il form
  } else {
    success.textContent = '';
  }
});
