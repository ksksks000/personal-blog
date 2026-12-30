const feed = [...document.querySelectorAll('.feed-item')];
const categoryButtons = [...document.querySelectorAll('.feed-filters button')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function filterFeed(category) {
  let count = 0;
  for (const item of feed) {
    item.hidden = category !== 'all' && item.dataset.category !== category;
    if (!item.hidden) { count++; item.classList.add('visible'); }
  }
  for (const button of categoryButtons) {
    const selected = button.dataset.category === category;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  }
  document.querySelector('#feed-status').textContent = `显示 ${count} 项内容`;
}
categoryButtons.forEach(button => button.addEventListener('click', () => filterFeed(button.dataset.category)));
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  document.body.classList.add('motion-ready');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('visible'); observer.unobserve(entry.target);
    }
  }, { threshold: .06 });
  feed.forEach(item => observer.observe(item));
}
const initial = new URLSearchParams(location.search).get('category');
if (categoryButtons.some(button => button.dataset.category === initial)) filterFeed(initial);
const topButton = document.querySelector('.back-top-fab');
let framePending = false;
function updateScroll() {
  const maxScroll = document.documentElement.scrollHeight - innerHeight;
  document.querySelector('.reading-progress').style.width = `${maxScroll > 0 ? scrollY / maxScroll * 100 : 0}%`;
  document.querySelector('.editorial-header').classList.toggle('scrolled', scrollY > 12);
  topButton.hidden = scrollY < 350;
  framePending = false;
}
window.addEventListener('scroll', () => {
  if (!framePending) { framePending = true; requestAnimationFrame(updateScroll); }
}, { passive: true });
window.addEventListener('resize', updateScroll);
topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' }));
updateScroll();
