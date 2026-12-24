import { findDemos } from './demos.js';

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

// Abstracts slide open and shut. Without this script they still open, just without the motion.
document.addEventListener('click', (e) => {
  const summary = e.target.closest('.list summary');
  if (!summary || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  e.preventDefault();
  const box = summary.parentElement;
  const fold = box.querySelector('.fold');
  const opening = !box.open || box.classList.contains('closing');
  // Start from wherever a half-finished slide is now.
  const from = box.open ? fold.offsetHeight : 0;
  fold.getAnimations().forEach((a) => a.cancel());
  box.open = true;
  box.classList.toggle('closing', !opening);
  const to = opening ? fold.scrollHeight : 0;
  const slide = fold.animate(
    { height: [`${from}px`, `${to}px`], opacity: [from ? 1 : 0, opening ? 1 : 0] },
    { duration: 300, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' },
  );
  slide.onfinish = () => {
    if (!opening) { box.open = false; box.classList.remove('closing'); }
    slide.cancel();
  };
});

// Filters on the publications page.
export function setup(root = document) {
  findDemos(root);
  const form = root.querySelector('#filters');
  if (!form) return;
  const rows = [...root.querySelectorAll('[data-topics]')];
  const count = root.querySelector('#count');
  // Search the title, authors, summary, venue and abstract, not the buttons or BibTeX.
  const text = new Map(rows.map((r) => {
    const copy = r.cloneNode(true);
    copy.querySelectorAll('.tools, pre, summary').forEach((x) => x.remove());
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
