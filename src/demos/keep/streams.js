// Made-up conversations for the game. Each has ten notes, and tasks that list the notes they need (counted from 0).
// A game uses one conversation from each group, in this order. In the first group the early notes matter most,
// in the second the late ones do, and in the third the useful notes sit in the middle and work in pairs.
export const STREAMS = [
  [
    { name: 'Planning a trip',
      notes: ['Ana is allergic to peanuts.', 'Ana’s flight lands in Lisbon at 9 pm on Friday.', 'Ana says it rained all morning.', 'Ana’s hotel stops check-in at 10 pm.', 'Ana thinks airport coffee costs too much.', 'Ana’s passport is valid until 2031.', 'Ana watched a film about whales.', 'Ana’s sister collects old maps.', 'Ana has new headphones.', 'Ana finally tidied her desk.'],
      tasks: [['Pick a restaurant that is safe for Ana.', [0]], ['Tell the taxi when to be at the airport.', [1]], ['Check whether Ana will reach the hotel in time.', [1, 3]], ['Suggest a gift for Ana’s sister.', [7]]] },
    { name: 'Moving house',
      notes: ['Ben’s new flat is on the fourth floor, with no lift.', 'Ben gets the keys on March 3.', 'Ben is tired of cardboard boxes.', 'Ben owns a piano that weighs 200 kilos.', 'Ben had soup for lunch.', 'Ben’s old landlord was friendly.', 'The van company is closed on Sundays.', 'Ben heard a song he liked.', 'Ben’s new neighbour has a loud dog.', 'Ben wants a yellow kitchen.'],
      tasks: [['Warn the movers about the stairs.', [0]], ['Find the first day Ben can move in.', [1]], ['Plan how to get the piano into the flat.', [0, 3]], ['Order paint for the kitchen.', [9]]] },
  ],
  [
    { name: 'Meeting a family',
      notes: ['Lena teaches chemistry.', 'Lena has a cat called Miso.', 'Lena grew up in Oslo.', 'Omar is Lena’s cousin.', 'Omar plays the cello.', 'Ruth is Lena’s mother.', 'Omar runs a bakery on Hill Street.', 'Ruth turns 70 on June 4.', 'Ruth loves roses.', 'The family has lunch at Ruth’s house on Sundays.'],
      tasks: [['Send Ruth a birthday card on the right day.', [7]], ['Choose flowers for Ruth.', [8]], ['Join the family for Sunday lunch.', [9]], ['Visit Omar at work.', [6]], ['Order Ruth’s birthday cake from Omar, for the right day.', [6, 7]], ['Say what Lena does for a living.', [0]]] },
    { name: 'A week at work',
      notes: ['The office plant is called Fern.', 'Kai’s desk is by the window.', 'Kai joined the team in May.', 'Kai drinks green tea.', 'The office printer jams a lot.', 'Kai’s manager is called Noor.', 'Noor only reads reports under two pages.', 'The sales report is due on Thursday at noon.', 'Noor is away on Wednesday.', 'The sales report has to be in French.'],
      tasks: [['Remind Kai when the report is due.', [7]], ['Check the report is in the right language.', [9]], ['Cut a report to a length Noor will read.', [6]], ['Pick a day to meet Noor.', [8]], ['Draft a sales report that Noor will read.', [6, 9]], ['Bring Kai a hot drink.', [3]]] },
  ],
  [
    { name: 'Hosting a dinner',
      notes: ['Six friends are coming to Mia’s on Saturday.', 'Mia spent an hour choosing music.', 'Raj does not eat meat.', 'Mia’s oven is broken.', 'Mia likes candles.', 'Raj’s partner can’t eat gluten.', 'Mia burned her toast this morning.', 'The shop near Mia closes at 5 pm.', 'Mia works until 4:30 on Saturday.', 'It might be windy.'],
      tasks: [['Choose a main course that Raj and his partner can share.', [2, 5]], ['Pick a dish for Raj that Mia is able to cook.', [2, 3]], ['Find a dessert for Raj’s partner.', [5]], ['Work out if Mia can shop after work on Saturday.', [7, 8]]] },
    { name: 'Looking after a dog',
      notes: ['Pepper is a five-year-old terrier.', 'Pepper barked at a balloon.', 'Pepper needs one heart pill every evening.', 'Pepper only takes pills hidden in cheese.', 'Pepper has a new red lead.', 'Pepper is terrified of thunder.', 'Pepper slept on the sofa.', 'Storms are forecast for Thursday night.', 'Pepper’s owner is back on Friday.', 'Pepper met a poodle in the park.'],
      tasks: [['Get Pepper to take the right pills today.', [2, 3]], ['Buy what you need to give Pepper a pill.', [3]], ['Plan for Thursday night with Pepper.', [5, 7]], ['Decide if Pepper would enjoy a loud fireworks show.', [5]]] },
  ],
];
