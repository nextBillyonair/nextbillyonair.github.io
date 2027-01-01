// A task counts only if every note it needs was kept, as in the paper.
export const SLOTS = 3;
export const covered = (s, kept) => s.tasks.filter(([, need]) => need.every((i) => kept.includes(i))).length / s.tasks.length;

// Any three notes can be the ones left at the end, so the best final memory is the best set of three.
// Random picks (reservoir sampling) leave every set equally often, so their score is the average over all sets.
export function bounds(s) {
  let best = -1, keep, sum = 0, n = 0;
  const T = s.notes.length;
  for (let a = 0; a < T; a++) for (let b = a + 1; b < T; b++) for (let c = b + 1; c < T; c++) {
    const v = covered(s, [a, b, c]);
    sum += v; n++;
    if (v > best) { best = v; keep = [a, b, c]; }
  }
  return { best, keep, random: sum / n, first: covered(s, [0, 1, 2]), newest: covered(s, [T - 3, T - 2, T - 1]) };
}
// 0 is random picks and 1 is perfect hindsight, pooled over the conversations.
export const gap = (rounds, key) => {
  const sum = (f) => rounds.reduce((a, r) => a + f(r), 0);
  return sum((r) => r[key] - r.random) / sum((r) => r.best - r.random);
};
