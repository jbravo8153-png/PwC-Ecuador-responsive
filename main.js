// Menú móvil
const btn = document.querySelector(".menuBtn");
const menu = document.querySelector(".menu");

btn.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  btn.setAttribute("aria-expanded", String(open));
});

// “Scrollspy” simple para marcar subnav activo
const links = Array.from(document.querySelectorAll(".subnav__link"));
const sections = links
  .map(a => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.remove("is-active"));
      const active = links.find(l => l.getAttribute("href") === `#${e.target.id}`);
      if (active) active.classList.add("is-active");
    }
  });
}, { rootMargin: "-40% 0px -55% 0px", threshold: 0.1 });

sections.forEach(s => obs.observe(s));
