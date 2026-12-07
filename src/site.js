const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('siteNav');
toggle.addEventListener('click', () => {
 const open = toggle.getAttribute('aria-expanded') !== 'true';
 toggle.setAttribute('aria-expanded', String(open));
 nav.classList.toggle('is-open', open);
});
nav.addEventListener('click', event => {
 if (event.target.closest('a')) { toggle.setAttribute('aria-expanded','false'); nav.classList.remove('is-open'); }
});
if ('IntersectionObserver' in window) {
 const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
 }), {threshold:.07});
 document.querySelectorAll('.service-card,.approach-grid article,.workspace-banner').forEach(node => {node.classList.add('reveal');observer.observe(node);});
}
