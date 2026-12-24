import css from './style.css?inline';
import { ARMS, MEANS, TYPES, odds } from './questions.js';
import { makeBandit } from './bandit.js';

const ROUNDS = 10;
const MORE = 300;
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const deck = () => [...shuffle([0, 1, 2, 3, 4]), ...shuffle([0, 1, 2, 3, 4])];

function mount(root) {
  let bandit, order, round, you, it, raf = 0, paused = false, step = null;
  root.innerHTML = `<div class="bandit">
    <div class="score" aria-live="polite"></div>
    <div class="screen" aria-live="polite"></div>
    <div class="levers">${ARMS.map((a, i) => `<button type="button" data-arm="${i}"><i><b></b></i><span>${a}</span></button>`).join('')}</div>
    <div class="next"></div>
    <dl class="means">${ARMS.map((a, i) => `<div><dt>${a}</dt><dd>${MEANS[i]}</dd></div>`).join('')}</dl>
    <div class="race" hidden></div>
    <p class="fine">The questions and odds are made up. The learning is real.</p>
  </div>`;
  const $ = (s) => root.querySelector(s);
  const levers = [...root.querySelectorAll('.levers button')];

  const score = () => {
    const dots = (list) => `<span class="dots" aria-hidden="true">${Array.from({ length: ROUNDS }, (_, i) => `<i class="${list[i] === undefined ? '' : list[i] ? 'hit' : 'miss'}"></i>`).join('')}</span>`;
    const sum = (l) => l.filter(Boolean).length;
    $('.score').innerHTML = `<p><b>You</b> ${dots(you)} <b>${sum(you)}</b></p><p><b>Bandit</b> ${dots(it)} <b>${sum(it)}</b></p>`;
  };
  const ask = () => {
    const t = TYPES[order[round]];
    levers.forEach((b) => { b.disabled = false; b.classList.remove('down', 'its'); });
    $('.screen').innerHTML = `<p class="kind">${t.name} question, ${round + 1} of ${ROUNDS}</p><p class="q">${t.q}</p><p class="hint">Pull a lever to choose a rewrite.</p>`;
    $('.next').innerHTML = '';
  };
  const pull = (arm) => {
    const type = order[round];
    const luck = Math.random();
    const its = bandit.pick(type);
    const mine = luck < odds(type, arm);
    const theirs = luck < odds(type, its);
    bandit.learn(type, its, theirs);
    you.push(mine); it.push(theirs);
    levers.forEach((b, i) => { b.disabled = true; b.classList.toggle('down', i === arm); b.classList.toggle('its', i === its); });
    $('.screen').innerHTML = `<p class="kind">You chose “${ARMS[arm]}”</p><p class="q">${TYPES[type].r[arm]}</p>
      <p class="verdict ${mine ? 'hit' : 'miss'}">${mine ? 'The model got it right.' : 'The model made something up.'}</p>
      <p class="hint">The bandit chose “${ARMS[its]}” and got a ${theirs ? 'right' : 'wrong'} answer.</p>`;
    score();
    round++;
    $('.next').innerHTML = round < ROUNDS
      ? '<button type="button" class="button" data-do="ask">Next question</button>'
      : `<button type="button" class="button" data-do="race">Give the bandit ${MORE} more</button>`;
    $('.next button').focus({ preventScroll: true });
  };
  const race = () => {
    const y = you.filter(Boolean).length, b = it.filter(Boolean).length;
    $('.screen').innerHTML = `<p class="q">${y > b ? 'You won the first ten.' : y < b ? 'The bandit won the first ten.' : 'The first ten were a tie.'} Ten questions isn’t long to learn, so let’s see how it does with ${MORE} more.</p>`;
    $('.levers').hidden = $('.means').hidden = true;
    $('.next').innerHTML = '';
    const box = $('.race'); box.hidden = false;
    const names = ['Bandit', ...ARMS.map((a) => `Always “${a.toLowerCase()}”`)];
    box.innerHTML = `<h3>Right answers so far</h3><div class="rows">${names.map((n, i) => `<div class="bar${i ? '' : ' main'}"><span>${n}</span><b>0%</b><i style="width:0"></i></div>`).join('')}</div>
      <h3>What the bandit has learned</h3>
      <div class="grid" role="img" aria-label="The bandit learns a different best rewrite for each type of question"><span></span>${ARMS.map((a) => `<span class="col">${a}</span>`).join('')}${TYPES.map((t, i) => `<span class="row">${t.name}</span>${ARMS.map((_, j) => `<i data-cell="${i}-${j}"></i>`).join('')}`).join('')}</div>
      <p class="sum"></p>`;
    const bars = [...box.querySelectorAll('.bar')];
    const wins = Array(ARMS.length + 1).fill(0);
    let n = 0;
    const one = () => {
      const type = Math.floor(Math.random() * TYPES.length), luck = Math.random();
      const arm = bandit.pick(type), won = luck < odds(type, arm);
      bandit.learn(type, arm, won);
      wins[0] += won;
      ARMS.forEach((_, i) => { wins[i + 1] += luck < odds(type, i); });
      n++;
    };
    const draw = () => {
      bars.forEach((el, i) => { const p = Math.round((100 * wins[i]) / n); el.children[1].textContent = `${p}%`; el.children[2].style.width = `${p}%`; });
      TYPES.forEach((_, i) => {
        const e = ARMS.map((_, j) => bandit.estimate(i, j)), top = e.indexOf(Math.max(...e));
        ARMS.forEach((_, j) => { const c = box.querySelector(`[data-cell="${i}-${j}"]`); c.style.setProperty('--v', e[j]); c.classList.toggle('top', j === top); });
      });
    };
    const finish = () => {
      step = null;
      box.querySelector('.sum').textContent = 'Each question type has its own best rewrite, so every fixed habit loses points somewhere. The bandit picks per question, and that is the idea behind the paper.';
      $('.next').innerHTML = '<button type="button" class="button" data-do="again">Play again</button>';
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { while (n < MORE) one(); draw(); finish(); return; }
    step = () => {
      if (paused) return;
      for (let i = 0; i < 2 && n < MORE; i++) one();
      draw();
      if (n < MORE) raf = requestAnimationFrame(step); else finish();
    };
    raf = requestAnimationFrame(step);
  };
  const begin = () => {
    bandit = makeBandit(TYPES.length, ARMS.length); order = deck(); round = 0; you = []; it = [];
    $('.race').hidden = true; $('.levers').hidden = $('.means').hidden = false;
    score(); ask();
  };
  root.onclick = (e) => {
    const lever = e.target.closest('[data-arm]'), act = e.target.closest('[data-do]')?.dataset.do;
    if (lever && !lever.disabled) pull(+lever.dataset.arm);
    if (act === 'ask') { ask(); levers[0].focus({ preventScroll: true }); }
    if (act === 'race') { race(); $('.score').scrollIntoView({ block: 'nearest' }); }
    if (act === 'again') begin();
  };
  begin();
  return {
    pause() { paused = true; cancelAnimationFrame(raf); },
    resume() { if (!paused) return; paused = false; if (step) raf = requestAnimationFrame(step); },
  };
}
export default { mount, css };
