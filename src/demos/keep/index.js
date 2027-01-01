import css from './style.css?inline';
import { STREAMS } from './streams.js';
import { SLOTS, covered, bounds, gap } from './score.js';

const pct = (v) => `${Math.round(v * 100)}%`;

function mount(root) {
  let game = Math.floor(Math.random() * 2), rounds, n, s, at, slots;
  root.innerHTML = `<div class="kp">
    <div class="top-line"><p class="kind"></p><p class="tally"></p></div>
    <div class="play-area">
      <div class="new"><p class="label">New note</p><p class="note" aria-live="polite"></p></div>
      <button type="button" class="button" data-do="skip">Let it go</button>
      <p class="label or">Or tap one of your three notes to swap it out</p>
      <div class="slots">${'<button type="button" data-slot><span></span></button>'.repeat(SLOTS)}</div>
      <p class="lost" aria-live="polite"></p>
    </div>
    <div class="result" hidden></div>
    <p class="fine">The conversations are made up for this game. The rules and the scoring follow the paper.</p></div>`;
  const $ = (q) => root.querySelector(q);
  const buttons = [...root.querySelectorAll('[data-slot]')];
  const top = () => requestAnimationFrame(() => $('.top-line').scrollIntoView({ block: 'nearest', behavior: 'instant' }));
  const replay = (el) => { el.classList.remove('in'); void el.offsetWidth; el.classList.add('in'); };

  function start() { rounds = []; n = 0; game = 1 - game; round(); }

  function round() {
    s = STREAMS[n][game];
    slots = [0, 1, 2]; at = SLOTS;
    $('.play-area').hidden = false; $('.result').hidden = true;
    $('.kind').textContent = `Conversation ${n + 1} of ${STREAMS.length}. ${s.name}`;
    $('.lost').textContent = 'The first three notes filled your memory. Anything you drop is gone for good.';
    buttons.forEach((b, i) => { b.firstChild.textContent = s.notes[slots[i]]; b.classList.remove('in'); });
    arrive();
  }

  function arrive() {
    $('.tally').textContent = `Note ${at + 1} of ${s.notes.length}`;
    $('.note').textContent = s.notes[at];
    replay($('.new'));
  }

  function decide(slot) {
    let gone = at;
    if (slot >= 0) {
      gone = slots[slot];
      slots[slot] = at;
      buttons[slot].firstChild.textContent = s.notes[at];
      replay(buttons[slot]);
    }
    $('.lost').textContent = `Forgotten: ${s.notes[gone]}`;
    if (++at < s.notes.length) arrive(); else reveal();
  }

  function reveal() {
    const r = { name: s.name, you: covered(s, slots), ...bounds(s) };
    rounds.push(r);
    const T = s.tasks.length, k = Math.round(r.you * T), last = n === STREAMS.length - 1;
    const rows = [['You', r.you, 1], ['Perfect hindsight', r.best], ['Always keep the newest', r.newest], ['Always keep the first', r.first], ['Random picks, on average', r.random]];
    $('.tally').textContent = '';
    $('.play-area').hidden = true;
    const out = $('.result');
    out.hidden = false;
    out.innerHTML = `<h3 tabindex="-1">Now the tasks arrive. You kept enough for ${k} of ${T}.</h3>
      <ul class="tasks">${s.tasks.map(([t, need]) => {
        const ok = need.every((i) => slots.includes(i));
        return `<li class="${ok ? 'ok' : 'no'}"><b>${t}</b><span class="mark">${ok ? 'Covered' : 'Missed'}</span>${need.map((i) => `<span class="need${slots.includes(i) ? '' : ' gone'}">${slots.includes(i) ? 'Kept' : 'Forgotten'}: ${s.notes[i]}</span>`).join('')}</li>`;
      }).join('')}</ul>
      <div class="rows"><p class="label">Tasks covered</p>${rows.map(([t, v, me]) => `<div class="bar${me ? ' main' : ''}"><span>${t}</span><b>${+(v * T).toFixed(1)} of ${T}</b><i style="width:${v * 100}%"></i></div>`).join('')}</div>
      ${r.you < r.best ? `<p>One best memory, in hindsight: ${r.keep.map((i) => s.notes[i].replace(/\.$/, '')).join('; ')}.</p>` : '<p>No other choice of three notes would have covered more.</p>'}
      <button type="button" class="button" data-do="${last ? 'end' : 'next'}">${last ? 'See your overall score' : 'Next conversation'}</button>`;
    out.querySelector('h3').focus({ preventScroll: true });
    top();
  }

  function end() {
    const g = gap(rounds, 'you');
    const cell = (v, r) => `<td${v === r.best ? ' class="top-score"' : ''}>${pct(v)}</td>`;
    $('.kind').textContent = 'Overall score';
    const out = $('.result');
    out.innerHTML = `<h3 tabindex="-1">${g > 0.995 ? 'You matched perfect hindsight.' : g > 0.005 ? `You closed ${pct(g)} of the gap between random picks and perfect hindsight.` : g < -0.005 ? 'Random picks would have done better this time.' : 'You did about as well as random picks.'}</h3>
      <table><caption>Share of tasks covered</caption><thead><tr><td></td><th scope="col">You</th><th scope="col">Keep first</th><th scope="col">Keep newest</th><th scope="col">Hindsight</th></tr></thead>
      <tbody>${rounds.map((r) => `<tr><th scope="row">${r.name}</th>${cell(r.you, r)}${cell(r.first, r)}${cell(r.newest, r)}${cell(r.best, r)}</tr>`).join('')}</tbody></table>
      <p>A simple rule that works in one conversation fails in the next. The paper found the same on three benchmarks, where the best simple rule was different each time.</p>
      <div class="rows"><p class="label">How much of the gap SAVOR, our method, closed</p>${[['LoCoMo', 37.8], ['PersonaMem-v2', 39.3], ['PerLTQA', 59.4]].map(([t, v]) => `<div class="bar main"><span>${t}</span><b>${v}%</b><i style="width:${v}%"></i></div>`).join('')}</div>
      <p>SAVOR weighs the new note against everything already in memory, and learns from finished conversations which notes turned out to matter. Its streams are far longer than these, so its scores and yours aren’t a direct match.</p>
      <button type="button" class="button" data-do="again">Play again</button>`;
    out.querySelector('h3').focus({ preventScroll: true });
    top();
  }

  root.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.slot !== undefined) return decide(buttons.indexOf(b));
    const what = b.dataset.do;
    if (what === 'skip') decide(-1);
    if (what === 'next') { n++; round(); top(); }
    if (what === 'end') end();
    if (what === 'again') { start(); top(); }
  });
  start();
}
export default { mount, css };
