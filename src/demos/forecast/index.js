import css from './style.css?inline';
import { MODELS, RACES } from './races.js';

const brier = (p, won) => (p / 100 - won) ** 2 * 100;
const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;
const shuffle = (list) => list.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map((v) => v[1]);
const odds = (p, r) => (p === 50 ? 'Even odds' : p > 50 ? `${p}% ${r.dem}` : `${100 - p}% ${r.rep}`);
const SURE = [['Just a hunch', 60], ['Pretty sure', 75], ['Certain', 95]];

function mount(root) {
  let races, n, looked, early, mine, side, wins;
  root.innerHTML = `<div class="fc">
    <div class="top-line"><p class="kind"></p><p class="tally" aria-live="polite"></p></div>
    <div><h3 class="q"></h3><p class="base"></p></div>
    <ol class="clues" aria-live="polite"></ol>
    <div class="pick"></div>
    <div class="go" aria-live="polite"></div>
    <p class="fine">Real races, forecasts and results from the SwingState data. Clues are shortened.</p></div>`;
  const $ = (s) => root.querySelector(s);
  const clue = (i) => {
    const li = document.createElement('li');
    li.innerHTML = `<b>${i ? 'Election Day' : 'Early October'}</b> ${races[n].clues[i]}`;
    $('.clues').append(li);
  };
  const tally = () => { $('.tally').textContent = `You ${wins[0]}, agents ${wins[1]}`; };

  function start() {
    // Three races the Democrat won and two the Republican won, so guessing one side doesn't pay.
    const pick = (won, k) => shuffle(RACES.filter((r) => r.won === won)).slice(0, k);
    races = shuffle([...pick(1, 3), ...pick(0, 2)]);
    n = 0; early = 0; mine = []; wins = [0, 0];
    tally();
    show();
  }

  function show() {
    const r = races[n];
    looked = false; side = null;
    $('.kind').textContent = `Race ${n + 1} of ${races.length}. ${r.place}`;
    $('.q').textContent = 'Who will win?';
    $('.base').textContent = r.base;
    $('.clues').replaceChildren();
    clue(0);
    $('.pick').innerHTML = [['dem', r.dem, 'Democrat'], ['rep', r.rep, 'Republican']]
      .map(([k, name, party]) => `<button type="button" class="${k}" data-side="${k}" aria-pressed="false"><b>${name}</b><span>${party}</span></button>`).join('');
    $('.go').innerHTML = '<button type="button" class="quiet" data-do="look">Look for more first</button>';
  }

  function choose(k) {
    side = k;
    for (const b of root.querySelectorAll('[data-side]')) b.setAttribute('aria-pressed', b.dataset.side === k);
    $('.go').innerHTML = `<p class="ask">How sure are you?</p>
      <div class="sure">${SURE.map(([t, p]) => `<button type="button" class="${k}" data-sure="${p}"><b>${t}</b><span>${p}%</span></button>`).join('')}</div>
      ${looked ? '' : '<button type="button" class="quiet" data-do="look">Look for more first</button>'}`;
  }

  function lock(sure) {
    const r = races[n], p = side === 'dem' ? sure : 100 - sure;
    mine.push(p); if (!looked) early++;
    const you = brier(p, r.won), ai = mean(r.ai.map((v) => brier(v, r.won)));
    const right = (side === 'dem') === !!r.won, beat = you < ai;
    wins[beat ? 0 : 1]++;
    tally();
    const winner = r.won ? 'dem' : 'rep';
    for (const b of root.querySelectorAll('[data-side]')) {
      b.disabled = true;
      b.classList.toggle('lost', b.dataset.side !== winner);
      if (b.dataset.side === winner) b.querySelector('span').textContent = 'Won';
    }
    const picks = r.ai.filter((v) => (v > 50) === !!r.won && v !== 50).length;
    const last = n === races.length - 1;
    $('.go').innerHTML = `<p class="won">${right ? 'You called it.' : 'Not this time.'} ${beat ? 'You beat the average agent.' : 'The average agent beat you.'}</p>
      <div class="scale" role="img" aria-label="You said ${odds(p, r)}. The agents averaged ${odds(Math.round(mean(r.ai)), r)}. The market said ${odds(Math.round(r.market), r)}.">
        <div class="marks">${r.ai.map((v) => `<i style="left:${100 - v}%"></i>`).join('')}<b style="left:${100 - r.market}%"></b><u style="left:${100 - p}%"></u></div></div>
      <div class="ends"><span>${r.dem}</span><span>${r.rep}</span></div>
      <p class="key"><span><u></u>You, ${odds(p, r)}</span><span><i></i>${picks} of 7 agents picked the winner</span><span><b></b>Market, ${odds(Math.round(r.market), r)}</span></p>
      <button type="button" class="button" data-do="${last ? 'end' : 'next'}">${last ? 'See the scores' : 'Next race'}</button>`;
    $('.go .button').focus({ preventScroll: true });
  }

  function end() {
    const err = (f) => mean(races.map((r, i) => brier(f(r, i), r.won)));
    const rows = [['You, the human', err((_, i) => mine[i]), 1], ['Prediction market', err((r) => r.market)], ...MODELS.map((m, k) => [m, err((r) => r.ai[k])])]
      .sort((a, b) => a[1] - b[1]);
    const max = Math.max(...rows.map((r) => r[1]), 1), place = rows.findIndex((r) => r[2]) + 1;
    $('.kind').textContent = 'Final scores';
    $('.q').textContent = place === 1 ? 'You came first of nine.' : `You came ${['', '', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth'][place]} of nine.`;
    $('.base').textContent = 'This is the average error on your five races, so shorter is better.';
    $('.clues').replaceChildren();
    $('.pick').replaceChildren();
    $('.go').innerHTML = `<div class="rows">${rows.map(([t, v, me]) => `<div class="bar${me ? ' main' : ''}"><span>${t}</span><b>${v.toFixed(1)}</b><i style="width:${(100 * v) / max}%"></i></div>`).join('')}</div>
      <p>${early ? `You stopped at the first clue ${['', 'once', 'twice'][early] ?? `${early} times`}.` : 'You looked for more every time.'} The agents often stopped too soon. In our study, making them search once more cut their error.</p>
      <p>Five close races leave a lot to luck. Over all 506, the market beat every agent.</p>
      <button type="button" class="button" data-do="again">Play again</button>
      <figure><video controls muted loop playsinline preload="none" poster="/swingstate/poster.jpg" width="1600" height="900" src="/swingstate/swingstate.mp4" aria-label="Animation of seven models forecasting every House, Senate and governor race each week from October 6, ending on the election results."></video>
      <figcaption>Watch the agents forecast all 506 races, week by week.</figcaption></figure>`;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) $('video').play().catch(() => {});
  }

  root.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b?.dataset.side) choose(b.dataset.side);
    if (b?.dataset.sure) lock(+b.dataset.sure);
    const what = b?.dataset.do;
    if (what === 'look') { looked = true; clue(1); b.remove(); }
    if (what === 'next') { n++; show(); }
    if (what === 'end') end();
    if (what === 'again') start();
    // On a phone the button sits below the question, so bring the top of the game back.
    if (['next', 'end', 'again'].includes(what)) requestAnimationFrame(() => $('.top-line').scrollIntoView({ block: 'nearest', behavior: 'instant' }));
  });
  start();
  // The video stops off screen and picks up again when it comes back.
  let held;
  return {
    pause() { const v = $('video'); if (v && !v.paused) { v.pause(); held = v; } },
    resume() { if (held?.isConnected) held.play().catch(() => {}); held = null; },
  };
}
export default { mount, css };
