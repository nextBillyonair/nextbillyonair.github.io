import { findDemos, load } from './demos.js';

// Copy buttons for BibTeX. If copying fails, the text is shown so it can be selected.
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-copy]');
  if (!b) return;
  const label = (b.dataset.label ??= b.textContent);
  const source = document.getElementById(b.dataset.copy);
  try { await navigator.clipboard.writeText(source.textContent); b.textContent = 'Copied'; }
  catch { source.hidden = false; b.textContent = 'Select the text to copy'; }
  setTimeout(() => (b.textContent = label), 2000);
});

// The parts of a paper's row slide open and shut. Without this script they still open, just without the motion.
const still = matchMedia('(prefers-reduced-motion: reduce)');
const height = (fold) => fold.getBoundingClientRect().height;
const slide = (fold, from, to) => {
  fold.getAnimations().forEach((a) => a.cancel());
  return fold.animate(
    { height: [`${from}px`, `${to}px`], opacity: [from ? 1 : 0, to ? 1 : 0] },
    { duration: 300, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' },
  );
};
const grow = (box, fold, from) => {
  const to = fold.scrollHeight;
  const a = slide(fold, from, to);
  a.onfinish = () => {
    a.cancel();
    // Something inside changed size on the way, so ease over the difference.
    if (Math.abs(height(fold) - to) > 2) grow(box, fold, to);
  };
};
document.addEventListener('click', async (e) => {
  const summary = e.target.closest('.list summary');
  if (!summary || still.matches) return;
  e.preventDefault();
  const box = summary.parentElement;
  const fold = box.querySelector('.fold');
  const opening = !box.open || box.classList.contains('closing');
  const turn = (box.turn = (box.turn ?? 0) + 1);
  // Start from wherever a half-finished slide is now.
  const from = box.open ? height(fold) : 0;
  box.classList.toggle('closing', !opening);
  if (!opening) {
    const a = slide(fold, from, 0);
    a.onfinish = () => { box.open = false; box.classList.remove('closing'); a.cancel(); fold.style.height = ''; };
    return;
  }
  const demo = fold.querySelector('[data-demo]');
  if (demo && demo.dataset.state !== 'ready') {
    // Give the game a moment to load, so the panel opens at its full size.
    fold.style.height = `${from}px`;
    box.open = true;
    let ready = false;
    const loading = load(demo).then(() => (ready = true));
    await Promise.race([loading, new Promise((r) => setTimeout(r, 400))]);
    if (box.turn !== turn) return;
    if (!ready) {
      const before = fold.scrollHeight;
      loading.then(() => { if (box.turn === turn && !fold.getAnimations().length) grow(box, fold, before); });
    }
    fold.style.height = '';
  }
  box.open = true;
  grow(box, fold, from);
});

// A video's poster is fetched when its panel opens.
document.addEventListener('toggle', ({ target }) => {
  for (const v of target.querySelectorAll('[data-poster]')) { v.poster = v.dataset.poster; delete v.dataset.poster; }
}, true);

// Videos in the list play while they are open and on screen.
const films = document.querySelectorAll('.list .film video');
if (films.length && !still.matches) {
  const watch = new IntersectionObserver((seen) => {
    for (const { target, isIntersecting } of seen) isIntersecting ? target.play().catch(() => {}) : target.pause();
  }, { threshold: 0.25 });
  films.forEach((v) => watch.observe(v));
}

// Filters on the publications page.
export function setup(root = document) {
  findDemos(root);
  const form = root.querySelector('#filters');
  if (!form) return;
  const rows = [...root.querySelectorAll('[data-topics]')];
  const count = root.querySelector('#count');
  // Search the title, authors, summary, venue, abstract and write-up, not the buttons, games or BibTeX.
  const text = new Map(rows.map((r) => {
    const copy = r.cloneNode(true);
    copy.querySelectorAll('.tools, pre, summary, .demo').forEach((x) => x.remove());
    return [r, copy.textContent.toLowerCase()];
  }));
  const run = () => {
    const topic = form.elements.topic.value;
    const words = form.elements.q.value.trim().toLowerCase();
    let n = 0;
    for (const r of rows) {
      const topicOk = !topic || (topic === 'play' ? r.hasAttribute('data-play') : r.dataset.topics.split('|').includes(topic));
      r.hidden = !(topicOk && text.get(r).includes(words));
      n += !r.hidden;
    }
    for (const g of root.querySelectorAll('[data-year]')) g.hidden = !g.querySelector('[data-topics]:not([hidden])');
    count.textContent = n ? `${n} ${n === 1 ? 'paper' : 'papers'}` : 'No papers match. Try another word or topic.';
  };
  form.addEventListener('input', run);
  form.addEventListener('submit', (e) => e.preventDefault());
}
setup();
window.siteSetup = setup;
