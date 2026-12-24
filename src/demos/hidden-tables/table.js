// A made-up bakery. `run` plays the Oracle: it executes the query on the real rows.
export const COLS = [['bake', 'text'], ['kind', 'text'], ['oven_c', 'number'], ['minutes', 'number'], ['sold', 'number']];
export const ROWS = [
  ['Sticky toffee pudding', 'Pudding', 180, 35, 64], ['Bread and butter pudding', 'Pudding', 170, 45, 41],
  ['Sourdough loaf', 'Bread', 240, 50, 88], ['Focaccia', 'Bread', 220, 25, 57], ['Rye loaf', 'Bread', 200, 60, 32],
  ['Lemon drizzle', 'Cake', 180, 50, 73], ['Carrot cake', 'Cake', 175, 40, 49], ['Egg tart', 'Tart', 210, 20, 95],
];
export const ASKS = [
  { q: 'How many bakes need more than 40 minutes?', a: '4' },
  { q: 'Which pudding sold the most?', a: 'Sticky toffee pudding' },
  { q: 'What is the average oven temperature for bread?', a: '220' },
];
const at = (c) => COLS.findIndex(([n]) => n === c);
const isText = (c) => COLS[at(c)][1] === 'text';

export function code({ col, op, val, act, target }) {
  const lines = [];
  if (col) {
    const v = isText(col) || Number.isNaN(Number(val)) || val === '' ? `"${val.replace(/["\\]/g, '')}"` : val;
    lines.push(op === 'is' && isText(col) ? `df = df[df["${col}"].str.lower() == ${v.toLowerCase()}]` : `df = df[df["${col}"] ${{ is: '==', more: '>', less: '<' }[op]} ${v}]`);
  }
  lines.push({
    count: 'final_answer = len(df)',
    max: `final_answer = df.loc[df["${target}"].idxmax(), "bake"]`,
    min: `final_answer = df.loc[df["${target}"].idxmin(), "bake"]`,
    sum: `final_answer = df["${target}"].sum()`,
    mean: `final_answer = df["${target}"].mean()`,
  }[act]);
  return lines.join('\n');
}

export function run({ col, op, val, act, target }) {
  let rows = ROWS;
  if (col) {
    const i = at(col), v = val.trim();
    if (!v) return { error: 'The filter has no value to compare with.' };
    if (isText(col) && op !== 'is') return { error: `TypeError: “${col}” holds text, so it can’t be more or less than something.` };
    if (!isText(col) && Number.isNaN(Number(v))) return { error: `TypeError: “${col}” holds numbers, and “${v}” isn’t one.` };
    rows = rows.filter((r) => (isText(col) ? r[i].toLowerCase() === v.toLowerCase() : op === 'is' ? r[i] === +v : op === 'more' ? r[i] > +v : r[i] < +v));
  }
  if (!rows.length) return { error: 'The code ran and found no valid results. No row matches that filter.' };
  if (act === 'count') return { value: String(rows.length) };
  if (isText(target)) return { error: `TypeError: “${target}” holds text, so that calculation doesn’t work on it.` };
  const i = at(target), nums = rows.map((r) => r[i]);
  if (act === 'max' || act === 'min') return { value: rows[nums.indexOf(Math[act](...nums))][0] };
  const total = nums.reduce((a, b) => a + b, 0);
  return { value: String(Math.round((act === 'sum' ? total : total / nums.length) * 10) / 10) };
}
