import css from './style.css?inline';

// Berlin and Kay's order. Each word has one focal shade.
const WORDS = [['white', '#ffffff'], ['black', '#0d0d0d'], ['red', '#c8141e'], ['green', '#1f8a3f'], ['yellow', '#f8d51c'], ['blue', '#1f4fc0'], ['brown', '#6d4020'], ['purple', '#76309a'], ['pink', '#f39ac0'], ['orange', '#ee7d15'], ['grey', '#8a8a8a']];
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
function lab([r, g, b]) { // OKLab
  [r, g, b] = [lin(r), lin(g), lin(b)];
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const hsl = (h, s, l) => [0, 8, 4].map((n) => { const k = (n + h / 30) % 12; return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)); });
const FOCAL = WORDS.map(([, h]) => lab(hex(h)));
const COLS = 18, LIGHT = [0.93, 0.83, 0.72, 0.61, 0.5, 0.4, 0.3, 0.21, 0.12];
const CHIPS = LIGHT.flatMap((l) => Array.from({ length: COLS }, (_, i) => (i === 0 ? hsl(0, 0, l) : hsl(((i - 1) * 360) / (COLS - 1), 0.82, l))));
const LABS = CHIPS.map(lab);
const css3 = (c) => `rgb(${c.map((v) => Math.round(v * 255)).join(' ')})`;
const nearest = (p, n) => { let best = 0, d = 9; for (let i = 0; i < n; i++) { const f = FOCAL[i], e = (p[0] - f[0]) ** 2 + (p[1] - f[1]) ** 2 + (p[2] - f[2]) ** 2; if (e < d) { d = e; best = i; } } return best; };

function mount(root) {
  root.innerHTML = `<div class="hues">
    <label for="hue-n">Your language has <b></b> color words</label>
    <input id="hue-n" type="range" min="2" max="11" value="3">
    <p class="words" aria-live="polite"></p>
    <div class="chart" role="img" aria-label="A chart of color shades, each grouped under its nearest color word">${CHIPS.map((c, i) => `<i data-i="${i}" style="--c:${css3(c)}"></i>`).join('')}</div>
    <p class="tell">Each dot is a real shade, and the square around it shows the word it would get. Tap any dot.</p></div>`;
  const $ = (s) => root.querySelector(s), chips = [...root.querySelectorAll('.chart i')];
  let picked = null;
  const tell = () => {
    if (picked === null) return;
    const n = +$('input').value, now = WORDS[nearest(LABS[picked], n)][0], all = WORDS[nearest(LABS[picked], WORDS.length)][0];
    $('.tell').textContent = now === all ? `You’d call this ${now}. With all eleven words it’s still ${all}.` : `With ${n} words you’d call this ${now}. With all eleven it would be ${all}.`;
  };
  const draw = () => {
    const n = +$('input').value;
    $('label b').textContent = n;
    $('.words').innerHTML = WORDS.map(([w, h], i) => `<span class="${i < n ? '' : 'off'}"><i style="background:${h}"></i>${w}</span>`).join('');
    chips.forEach((el, i) => { el.style.backgroundColor = WORDS[nearest(LABS[i], n)][1]; });
    tell();
  };
  $('input').addEventListener('input', draw);
  $('.chart').addEventListener('click', (e) => {
    const el = e.target.closest('[data-i]'); if (!el) return;
    chips[picked]?.classList.remove('on'); picked = +el.dataset.i; el.classList.add('on'); tell();
  });
  draw();
}
export default { mount, css };
