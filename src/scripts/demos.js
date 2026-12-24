// Finds every <div data-demo="name"> on the page. A demo's code is downloaded
// only when its box is about to scroll into view, and it is told to pause when
// it leaves the screen.
const loaders = import.meta.glob('../demos/*/index.js');
const running = new WeakMap();

// After a jump to #play-something, demos above the target can still grow as they
// load. Hold the target in place until the visitor scrolls or taps.
let target = null;
const hold = () => {
  target = location.hash.startsWith('#play-') ? document.getElementById(location.hash.slice(1)) : null;
  if (target && !target.open) { target.open = true; target.scrollIntoView(); }
};
addEventListener('hashchange', hold);
document.addEventListener('click', (e) => { if (e.target.closest('a[href^="#play-"]')) setTimeout(hold); });
for (const t of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(t, () => (target = null), { passive: true });
const settle = () => target?.scrollIntoView({ behavior: 'instant' });
addEventListener('scrollend', settle);
new ResizeObserver(settle).observe(document.body);
hold();

// Loads a demo once, however it was asked for.
const loads = new WeakMap();
export function load(box) {
  near.unobserve(box);
  if (!loads.has(box)) loads.set(box, start(box));
  return loads.get(box);
}

async function start(box) {
  const name = box.dataset.demo;
  box.dataset.state = 'loading';
  try {
    const { default: demo } = await loaders[`../demos/${name}/index.js`]();
    if (demo.css && !document.querySelector(`style[data-for="${name}"]`)) {
      const s = document.createElement('style');
      s.dataset.for = name;
      s.textContent = demo.css;
      document.head.append(s);
    }
    box.replaceChildren();
    running.set(box, demo.mount(box) ?? {});
    box.dataset.state = 'ready';
    settle();
  } catch (err) {
    console.error(err);
    box.dataset.state = 'failed';
    box.innerHTML = '<p class="demo-note">This one didn’t load. <button type="button">Try again</button></p>';
    box.querySelector('button').onclick = () => start(box);
  }
}

const near = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) load(e.target);
}, { rootMargin: '250px' });

const seen = new IntersectionObserver((entries) => {
  for (const e of entries) running.get(e.target)?.[e.isIntersecting ? 'resume' : 'pause']?.();
});

export function findDemos(root = document) {
  for (const box of root.querySelectorAll('[data-demo]:not([data-state])')) {
    box.dataset.state = 'waiting';
    near.observe(box);
    seen.observe(box);
  }
}
