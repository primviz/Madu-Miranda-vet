const header = document.querySelector('.header');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function closeMenu() {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Abrir menu');
}
window.addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 20), {passive:true});
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
document.addEventListener('click', e => { if (!e.target.closest('.nav-wrap')) closeMenu(); });
document.querySelectorAll('.cta-form').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  closeMenu();
  if (a.dataset.service) document.querySelector('#servico').value = a.dataset.service;
  document.querySelector('#agendamento').scrollIntoView({behavior:reducedMotion ? 'auto' : 'smooth'});
  // Foco sem abrir o teclado mobile durante a navegação.
  const heading = document.querySelector('.booking-copy h2');
  heading.setAttribute('tabindex', '-1');
  heading.focus({preventScroll:true});
}));
// O evento click fecha as demais perguntas imediatamente, inclusive em navegadores
// que ainda não implementam o agrupamento nativo pelo atributo name.
const questions = [...document.querySelectorAll('.accordion details')];
questions.forEach(current => {
  current.querySelector('summary').addEventListener('click', () => {
    if (!current.open) questions.forEach(other => { if (other !== current) other.open = false; });
  });
  current.addEventListener('toggle', () => {
    if (current.open) questions.forEach(other => { if (other !== current) other.open = false; });
  });
});
document.querySelector('#year').textContent = new Date().getFullYear();
