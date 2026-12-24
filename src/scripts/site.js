import { findDemos } from './demos.js';

// Copy buttons for BibTeX.
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-copy]');
  if (!b) return;
  const text = document.getElementById(b.dataset.copy).textContent;
  try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; }
  catch { b.textContent = 'Select the text to copy'; }
  setTimeout(() => (b.textContent = 'Copy BibTeX'), 2000);
});

// Filters on the publications page.
export function setup(root = document) {
  findDemos(root);
  const form = root.querySelector('#filters');
  if (!form) return;
  const rows = [...root.querySelectorAll('[data-topics]')];
  const count = root.querySelector('#count');
  const run = () => {
    const topic = form.elements.topic.value;
    const words = form.elements.q.value.trim().toLowerCase();
    let n = 0;
    for (const r of rows) {
      const topicOk = !topic || (topic === 'play' ? r.hasAttribute('data-play') : r.dataset.topics.split('|').includes(topic));
      r.hidden = !(topicOk && `${r.textContent} ${r.dataset.abstract ?? ''}`.toLowerCase().includes(words));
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
