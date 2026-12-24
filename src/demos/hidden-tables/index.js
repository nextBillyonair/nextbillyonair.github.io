import css from './style.css?inline';
import { COLS, ROWS, ASKS, code, run } from './table.js';

const ROUNDS = 7;
const opts = (list) => list.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
const names = COLS.map(([n]) => [n, n]);

function mount(root) {
  let n = 0, round = 0, solved = 0;
  root.innerHTML = `<div class="hidden-t">
    <p class="kind"></p><p class="q"></p>
    <div class="scroll"><table><thead><tr>${COLS.map(([c, t]) => `<th>${c}<small>${t}</small></th>`).join('')}</tr></thead>
    <tbody>${ROWS.map((r) => `<tr>${r.map((_, i) => `<td class="${i > 1 ? 'num' : ''}"><i></i></td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <form>
      <div class="line"><label for="ht-col">Keep rows where</label>
        <select id="ht-col" name="col">${opts([['', '(keep every row)'], ...names])}</select>
        <select id="ht-op" name="op" aria-label="Comparison">${opts([['is', 'is'], ['more', 'is more than'], ['less', 'is less than']])}</select>
        <input id="ht-val" name="val" aria-label="Value" placeholder="a value" autocomplete="off" autocapitalize="off"></div>
      <div class="line"><label for="ht-act">Then</label>
        <select id="ht-act" name="act">${opts([['count', 'count the rows'], ['max', 'name the bake with the highest'], ['min', 'name the bake with the lowest'], ['sum', 'add up'], ['mean', 'average']])}</select>
        <select id="ht-target" name="target" aria-label="Column to use">${opts(names)}</select></div>
      <pre aria-label="Your query as Python"><code></code></pre>
      <div class="go"><button class="button">Send to the Oracle</button><button type="button" class="quiet" data-do="peek">Show me the table</button></div>
    </form>
    <div class="reply" aria-live="polite"></div>
    <p class="fine">The bakery is made up. Your query runs on it for real.</p></div>`;
  const $ = (s) => root.querySelector(s), f = $('form').elements;
  const read = () => ({ col: f.col.value, op: f.op.value, val: f.val.value, act: f.act.value, target: f.target.value });
  const sync = () => {
    f.op.hidden = f.val.hidden = !f.col.value;
    f.target.hidden = f.act.value === 'count';
    $('pre code').textContent = code(read());
  };
  const say = (cls, text, action, label) => {
    const box = $('.reply'), p = document.createElement('p');
    p.className = cls; p.textContent = text; box.replaceChildren(p);
    if (action) { const b = document.createElement('button'); b.type = 'button'; b.className = 'button'; b.dataset.do = action; b.textContent = label; box.append(b); }
  };
  const ask = () => {
    round = 0;
    $('.kind').textContent = `Question ${n + 1} of ${ASKS.length}`;
    $('.q').textContent = ASKS[n].q;
    f.col.value = ''; f.op.value = 'is'; f.val.value = ''; f.act.value = 'count'; f.target.value = 'bake';
    $('.go .button').disabled = false;
    $('.reply').replaceChildren(); sync();
  };
  const cover = (on) => root.querySelectorAll('tbody tr').forEach((tr, i) => [...tr.cells].forEach((td, j) => { if (on) td.innerHTML = '<i></i>'; else td.textContent = ROWS[i][j]; }));
  const reveal = (text) => { cover(false); $('.go').hidden = true; say('ok', text, 'again', 'Start over'); };

  $('form').addEventListener('input', sync);
  $('form').addEventListener('submit', (e) => {
    e.preventDefault();
    if ($('.go .button').disabled) return;
    round++;
    const out = run(read()), last = n === ASKS.length - 1, left = ROUNDS - round;
    if (out.value === ASKS[n].a) {
      solved++; $('.go .button').disabled = true;
      say('ok', `“${out.value}” is right, in ${round} ${round === 1 ? 'round' : 'rounds'}. You still haven’t seen a single row.`, last ? 'end' : 'next', last ? 'Uncover the table' : 'Next question');
    } else {
      const what = out.error ? out.error + (out.error.startsWith('TypeError') ? ' The Oracle removed the row contents from this message.' : '') : 'The code ran, and its answer is wrong.';
      if (left) say('no', `${what} ${left} ${left === 1 ? 'round' : 'rounds'} left.`);
      else { $('.go .button').disabled = true; say('no', `${what} That was the last of your ${ROUNDS} rounds.`, last ? 'end' : 'next', last ? 'Uncover the table' : 'Next question'); }
    }
  });
  root.onclick = (e) => {
    const act = e.target.closest('[data-do]')?.dataset.do;
    if (act === 'next') { n++; ask(); $('.kind').scrollIntoView({ block: 'nearest' }); }
    if (act === 'end') reveal(`You solved ${solved} of ${ASKS.length} using column names alone. The model faces the same puzzle: turn a plain question into code without seeing how the values are written.`);
    if (act === 'peek') reveal('Here are the rows. The model never gets to do this.');
    if (act === 'again') { n = 0; solved = 0; cover(true); $('.go').hidden = false; ask(); }
  };
  ask();
}
export default { mount, css };
