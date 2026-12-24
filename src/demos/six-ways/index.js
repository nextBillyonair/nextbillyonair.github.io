import css from './style.css?inline';
import QS from './questions.js';

function mount(root) {
  let n = 0, off = 0, timers = [];
  root.innerHTML = `<div class="six"><p class="kind"></p><div class="bet"></div><div class="result" aria-live="polite"></div><ol class="cards"></ol>
    <p class="fine">The answers were written for this demo to show the kinds of mistakes models make.</p></div>`;
  const $ = (s) => root.querySelector(s);
  const ask = () => {
    $('.kind').textContent = `Question ${n + 1} of ${QS.length}, worded six ways`;
    $('.cards').innerHTML = QS[n].ways.map(([q]) => `<li><p>${q}</p><p class="ans"></p></li>`).join('');
    $('.bet').innerHTML = `<p id="six-bet">How many of the six answers will be wrong?</p><div role="group" aria-labelledby="six-bet">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<button type="button" data-bet="${i}">${i}</button>`).join('')}</div>`;
    $('.result').innerHTML = '';
  };
  const bet = (guess) => {
    const { ways, truth } = QS[n], wrong = ways.filter((w) => !w[2]).length;
    root.querySelectorAll('[data-bet]').forEach((b) => { b.disabled = true; b.classList.toggle('mine', +b.dataset.bet === guess); });
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards = [...root.querySelectorAll('.cards li')];
    ways.forEach(([, a, ok], i) => timers.push(setTimeout(() => {
      cards[i].className = ok ? 'right' : 'wrong';
      cards[i].lastElementChild.textContent = `${a} ${ok ? '(right)' : '(wrong)'}`;
    }, still ? 0 : 350 * (i + 1))));
    timers.push(setTimeout(() => {
      off += Math.abs(guess - wrong);
      const last = n === QS.length - 1;
      const hit = guess === wrong ? 'You called it.' : `You bet ${guess}.`;
      $('.result').innerHTML = `<p class="big">${wrong} of 6 wrong</p><p>${hit} ${truth} We’d put this question’s risk at ${Math.round((100 * wrong) / 6)}%.</p>
        ${last ? `<p>Your bets were off by ${off} in total. The facts stayed the same across each set of six, and only the wording changed. HalluciBot learns to spot the risky questions before anyone answers them.</p>` : ''}
        <button type="button" class="button" data-do="${last ? 'again' : 'next'}">${last ? 'Start over' : 'Next question'}</button>`;
    }, still ? 0 : 2500));
  };
  root.onclick = (e) => {
    const b = e.target.closest('[data-bet]'), act = e.target.closest('[data-do]')?.dataset.do;
    if (b && !b.disabled) bet(+b.dataset.bet);
    if (act) { timers = []; if (act === 'next') n++; else { n = 0; off = 0; } ask(); $('.kind').scrollIntoView({ block: 'nearest' }); }
  };
  ask();
}
export default { mount, css };
