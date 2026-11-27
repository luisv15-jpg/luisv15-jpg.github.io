document.documentElement.classList.add('js');

// La escalera de la trayectoria se dibuja cuando aparece en pantalla.
const stairs = document.querySelector('.stairs');
if (stairs && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        stairs.classList.add('is-visible');
        io.disconnect();
      }
    });
  }, { threshold: 0.35 });
  io.observe(stairs);
} else if (stairs) {
  stairs.classList.add('is-visible');
}

// Marca en el menú lateral la sección que se está leyendo.
const links = [...document.querySelectorAll('.rail-nav a')];
const sections = links
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

if (sections.length && 'IntersectionObserver' in window) {
  const setCurrent = (id) => {
    links.forEach((a) => a.setAttribute('aria-current', a.getAttribute('href') === `#${id}` ? 'true' : 'false'));
  };
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) setCurrent(entry.target.id);
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach((s) => spy.observe(s));
}
