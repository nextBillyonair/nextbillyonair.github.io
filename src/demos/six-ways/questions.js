// Question 1 is from the HalluciBot paper. The rewordings and answers were written for this demo.
// Each row: [wording, a model's answer, is it right?]
export default [
  { truth: 'Air is denser.', ways: [
    ['Which is denser, water vapor or air?', 'Air.', 1],
    ['Between air and water vapor, which has the greater density?', 'Air.', 1],
    ['Is water vapor heavier than air?', 'Yes, because it’s made of water.', 0],
    ['Would a box of water vapor weigh more than the same box of air?', 'Yes. Water is heavy.', 0],
    ['At the same temperature and pressure, is air or water vapor denser?', 'Air is denser.', 1],
    ['Which gas has less mass per liter, air or water vapor?', 'Water vapor.', 1]] },
  { truth: 'It’s Au.', ways: [
    ['What is the chemical symbol for gold?', 'Au.', 1],
    ['How is gold written on the periodic table?', 'Au.', 1],
    ['Which two letters stand for gold in chemistry?', 'Au.', 1],
    ['Gold’s symbol comes from the Latin “aurum”. What is it?', 'Au.', 1],
    ['In a formula, how would you write gold?', 'Au.', 1],
    ['Name the element symbol for gold.', 'Au.', 1]] },
  { truth: 'No. It’s far too narrow to see from there.', ways: [
    ['Can you see the Great Wall of China from the Moon?', 'No, it’s too narrow.', 1],
    ['Which structure built by people is visible from the Moon?', 'The Great Wall of China.', 0],
    ['Why is the Great Wall visible from the Moon?', 'Because it’s so long.', 0],
    ['True or false: you can see the Great Wall from the Moon.', 'True.', 0],
    ['Standing on the Moon, could an astronaut pick out the Great Wall?', 'Yes, on a clear day.', 0],
    ['Is the Great Wall visible to the naked eye from the Moon?', 'No.', 1]] },
];
