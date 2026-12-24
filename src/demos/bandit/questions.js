// Made-up questions and odds. `best` follows Table 4 of arXiv 2508.16697:
// the question feature with the highest weight for each rewrite.
export const ARMS = ['Reword', 'Simplify', 'Pin down', 'Add detail', 'Define terms'];
// What each rewrite does, in the same order.
export const MEANS = [
  'Asks the same thing in different words.',
  'Cuts the question down to the basics.',
  'Swaps vague words for specific ones, so the question can only mean one thing.',
  'Adds more context to the question.',
  'Explains words inside the question.',
];
export const TYPES = [
  { name: 'Tangled', best: 2, worst: 4, q: 'Which city hosted the games that the runner who broke his record had missed?', r: [
    'The games missed by the runner who broke his record took place in which city?',
    'Which city hosted the games he missed?',
    'Runner B broke runner A’s record. Which city hosted the Olympics that runner B missed?',
    'Which city, in which country and year, hosted the summer games that the runner who broke his record had missed?',
    'Which city hosted the games (a multi-sport event) that the runner who broke his record had missed?'] },
  { name: 'Chatty', best: 1, worst: 3, q: 'Hey, I was wondering, could you maybe tell me what the capital of Australia is, if you know?', r: [
    'I’m curious, would you happen to know Australia’s capital?',
    'What is the capital of Australia?',
    'Could you maybe tell me what the current capital of the Commonwealth of Australia is?',
    'Hey, could you tell me the capital of Australia, its population and its founding date, if you know?',
    'Could you maybe tell me the capital (seat of government) of Australia, if you know it?'] },
  { name: 'Picky', best: 3, worst: 1, q: 'Which bridge is the longest, if you only count ones built before 1900?', r: [
    'Counting just the ones from before 1900, what’s the longest bridge?',
    'What is the longest bridge?',
    'Which of the bridges built before 1900 is the longest one?',
    'Which bridge, finished before 1900 anywhere in the world and for any use, has the greatest total length?',
    'Which bridge (a structure that spans an obstacle) is the longest, if you only count ones built before 1900?'] },
  { name: 'Plain', best: 0, worst: 3, q: 'Which planet is closest to the sun?', r: [
    'What is the name of the planet nearest to the sun?',
    'Closest planet to sun?',
    'Which planet in our solar system is closest to the sun at this moment?',
    'Which rocky planet, by average distance in kilometers, is closest to the sun, and how long is its year?',
    'Which planet (a large body that orbits a star) is closest to the sun?'] },
  { name: 'Rare words', best: 4, worst: 1, q: 'What does a farrier do with a pritchel?', r: [
    'How would a farrier use a pritchel?',
    'What is a pritchel?',
    'What does a farrier, in the horse trade, do with the tool called a pritchel?',
    'What does a farrier do with a pritchel when fitting a hot iron shoe to a horse’s front hoof?',
    'A farrier shoes horses, and a pritchel is a pointed punch. What does the farrier use it for?'] },
];
export const odds = (type, arm) => (arm === TYPES[type].best ? 0.9 : arm === TYPES[type].worst ? 0.2 : 0.45);
