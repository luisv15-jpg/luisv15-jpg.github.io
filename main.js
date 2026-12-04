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

// ---------- Menú lateral: marca la sección que se está leyendo ----------
// Regla general: la última sección cuyo inicio ya pasó la línea de lectura.
// - Stack y Formación comparten fila en pantallas anchas: si empiezan a la misma altura se
//   resaltan las dos, pero aria-current va solo en la primera (un menú tiene un solo "actual").
// - Al final de la página se marca la última sección (Contacto), que es corta y no llega a la línea.
// - La sección elegida en el menú manda hasta que el usuario se desplace por su cuenta: en una
//   ventana alta el navegador no puede subirla hasta arriba y, sin esto, se marcaría Contacto.
const READING_LINE = 0.4; // fracción de la altura de la ventana
const SAME_ROW_PX = 2;    // tolerancia para "empiezan a la misma altura" y para "llegó al final"
const USER_SCROLL_EVENTS = ['wheel', 'touchmove', 'keydown'];

const links = [...document.querySelectorAll('.rail-nav a')];
const idOf = (a) => a.getAttribute('href').slice(1);
const sections = links.map((a) => document.getElementById(idOf(a))).filter(Boolean);

let chosenId = null;

const atPageEnd = () => {
  const doc = document.documentElement;
  const scrolls = doc.scrollHeight > window.innerHeight;
  return scrolls && window.scrollY + window.innerHeight >= doc.scrollHeight - SAME_ROW_PX;
};

const readingIds = () => {
  if (atPageEnd()) return [sections[sections.length - 1].id];
  const line = window.innerHeight * READING_LINE;
  const passed = sections
    .map((s) => ({ id: s.id, top: s.getBoundingClientRect().top }))
    .filter((s) => s.top <= line);
  if (!passed.length) return [sections[0].id];
  const lastTop = Math.max(...passed.map((s) => s.top));
  return passed.filter((s) => lastTop - s.top <= SAME_ROW_PX).map((s) => s.id);
};

const markCurrent = () => {
  const ids = chosenId ? [chosenId] : readingIds();
  links.forEach((a) => {
    const id = idOf(a);
    a.classList.toggle('is-current', ids.includes(id));
    a.setAttribute('aria-current', id === ids[0] ? 'true' : 'false');
  });
};

if (sections.length) {
  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      markCurrent();
    });
  };
  const release = () => {
    if (chosenId === null) return;
    chosenId = null;
    schedule();
  };

  links.forEach((a) => a.addEventListener('click', () => {
    chosenId = idOf(a);
    schedule();
  }));
  USER_SCROLL_EVENTS.forEach((type) => window.addEventListener(type, release, { passive: true }));
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  // La fuente o las imágenes pueden cambiar las alturas sin que haya scroll.
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.body);
  markCurrent();
}

// El año del pie se actualiza solo; sin JavaScript queda el que trae el HTML.
const year = document.querySelector('[data-year]');
if (year) year.textContent = String(new Date().getFullYear());
