// Thompson sampling with one Beta belief for every (question type, rewrite) pair.
const gamma = (k) => { let s = 0; for (let i = 0; i < k; i++) s -= Math.log(1 - Math.random()); return s; };
const beta = (a, b) => { const x = gamma(a); return x / (x + gamma(b)); };

export function makeBandit(types, arms) {
  const belief = Array.from({ length: types }, () => Array.from({ length: arms }, () => ({ hit: 1, miss: 1 })));
  return {
    pick(type) {
      const draws = belief[type].map((b) => beta(b.hit, b.miss));
      return draws.indexOf(Math.max(...draws));
    },
    learn(type, arm, won) { belief[type][arm][won ? 'hit' : 'miss']++; },
    estimate(type, arm) { const b = belief[type][arm]; return b.hit / (b.hit + b.miss); },
    tries(type, arm) { const b = belief[type][arm]; return b.hit + b.miss - 2; },
  };
}
