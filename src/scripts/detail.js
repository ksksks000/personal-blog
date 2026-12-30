const tocLinks = [...document.querySelectorAll('.toc a')];
const headings = [...document.querySelectorAll('.post h2[id], .post h3[id]')];
let scheduled = false;
function updateToc() {
  if (!headings.length) return;
  const current = headings.filter(heading => heading.getBoundingClientRect().top <= 150).at(-1) || headings[0];
  for (const link of tocLinks) {
    const active = link.hash === `#${current.id}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  scheduled = false;
}
window.addEventListener('scroll', () => {
  if (!scheduled) { scheduled = true; requestAnimationFrame(updateToc); }
}, { passive: true });
updateToc();
document.querySelector('.to-top').addEventListener('click', event => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
});
