// Everything the game knows about: kitchen things and their beasts, critters, nights, magnets, notes.
// Distances are in cells of the tablecloth, times in seconds.

export const COLS = 18, ROWS = 11;

// A kitchen thing does nothing. Its shadow does the work.
//   len  = [shortest, cells of shadow per cell of lamp distance, longest at level 1/2/3]
//   wide = half width of the shadow at its widest, level 1/2/3
//   shape = [along 0..1, share of the half width] used to decide what the shadow touches
export const THINGS = {
  scissors: {
    name: 'Scissors', beast: 'Crocodile', cost: 50,
    does: 'Snaps at the nearest critters.',
    trait: 'A bite that sends one running is free. It bites again at once.',
    len: [1.25, 0.92, [4.3, 4.8, 5.4]], wide: [0.62, 0.7, 0.8],
    shape: [[0, .35], [.3, .55], [.5, .85], [.8, 1], [1, .7]],
    every: [0.8, 0.72, 0.62], scare: [8, 14, 24], jump: [12, 20, 34], targets: [1, 2, 3]
  },
  teapot: {
    name: 'Teapot', beast: 'Elephant', cost: 90,
    does: 'Stomps on everything in its shadow and stops it for a moment.',
    trait: 'The stomp shakes the table around its trunk as well.',
    len: [1.35, 0.85, [3.9, 4.35, 4.9]], wide: [1.25, 1.38, 1.55],
    shape: [[0, .3], [.12, .55], [.3, 1], [.5, .9], [.62, .42], [1, .32]],
    every: [2.1, 1.95, 1.8], scare: [9.5, 17, 28], jump: [8, 14, 24], stun: [0.45, 0.6, 0.8], push: 0.3, quake: 1.7
  },
  spoon: {
    name: 'Spoon', beast: 'Cobra', cost: 65,
    does: 'Long reach. Whatever it touches keeps shivering.',
    trait: 'Shivers jump to the next critter.',
    len: [1.5, 1.05, [5.3, 5.9, 6.6]], wide: [0.5, 0.56, 0.64],
    shape: [[0, .3], [.5, .4], [.7, .95], [.85, 1], [1, .45]],
    every: [0.5, 0.5, 0.5], scare: [3.4, 6, 10.5], jump: [9, 16, 27], shiver: [5.5, 10, 18], sway: 0.42
  },
  candle: {
    name: 'Candle', beast: 'Second light', cost: 100,
    does: 'A light that stays put. Things near it cast a second beast.',
    trait: 'Burns as bright as your lamp.',
    reach: [3.7, 4.5, 5.5], power: [0.7, 0.85, 1.05]
  },
  whisk: {
    name: 'Whisk', beast: 'Octopus', cost: 80,
    does: 'Tangles up everything it touches and slows it down.',
    trait: 'Every few seconds it grabs four critters and holds them.',
    len: [1.3, 0.86, [3.9, 4.3, 4.8]], wide: [1.15, 1.26, 1.4],
    shape: [[0, .3], [.15, .6], [.4, .62], [.6, .85], [.85, 1], [1, .75]],
    every: [0.5, 0.5, 0.5], scare: [1.2, 2.4, 4.2], jump: [6, 10, 16], slow: [0.5, 0.6, 0.68], holdEvery: 4, hold: 1.4
  },
  umbrella: {
    name: 'Drink umbrella', beast: 'Bats', cost: 110,
    does: 'Little bats peel off and hunt on their own, all over the table.',
    trait: 'Every bat bites three times before it fades.',
    len: [1.2, 0.72, [3.0, 3.3, 3.7]], wide: [1.5, 1.65, 1.85],
    shape: [[0, .2], [.25, .7], [.5, 1], [.8, .85], [1, .35]],
    every: [0.5, 0.5, 0.5], scare: [1.5, 2.7, 4.6], jump: [6, 10, 16], batEvery: [2.3, 1.9, 1.5], bat: [9, 16, 26], batHits: [1, 2, 3]
  },
  twigs: {
    name: 'Twigs in a bottle', beast: 'Stag', cost: 140,
    does: 'Charges far past its own shadow, through everything in line.',
    trait: 'Critters it hits are carried back down the trail.',
    len: [1.45, 0.95, [4.6, 5.1, 5.7]], wide: [1.1, 1.2, 1.34],
    shape: [[0, .45], [.2, .42], [.45, .38], [.6, .8], [.75, 1], [1, .9]],
    every: [4.1, 3.7, 3.3], scare: [25, 44, 76], jump: [7, 12, 20], charge: 1.8, drag: 1.7
  }
};

export const UPGRADE = [0, 0.9, 1.9]; // price of level 2 and 3 as a share of the base price

export const CRITTERS = {
  ant:     { name: 'Ants', crowd: 3, nerve: 20, speed: 1.65, sugar: 2, bite: 1, size: .26, thick: 0,
             tip: 'Easily scared. Break the front of the line and the rest will follow.' },
  beetle:  { name: 'Beetles', crowd: 4, nerve: 96, speed: 1.02, sugar: 7, bite: 1, size: .38, thick: 4,
             tip: 'Thick shell. Faint shadows hardly bother them, so bring the lamp close.' },
  moth:    { name: 'Moths', crowd: 0, nerve: 34, speed: 2.7, sugar: 5, bite: 0, size: .36, thick: 0, flies: true,
             tip: 'They circle your lamp and dim it. Slip the lamp behind something and they fly straight into its beast.' },
  roach:   { name: 'Roaches', crowd: 3, nerve: 52, speed: 1.32, sugar: 5, bite: 1, size: .36, thick: 0,
             tip: 'The closer your lamp, the faster they run.' },
  firefly: { name: 'Fireflies', crowd: 0, nerve: 62, speed: 1.22, sugar: 8, bite: 1, size: .3, thick: 0,
             tip: 'Their glow washes out shadows. Strike when they blink off.' },
  mouse:   { name: 'Mice', crowd: 10, nerve: 420, speed: 2.3, sugar: 26, bite: 2, size: .55, thick: 3,
             tip: 'They dash, stop, sniff, and dash again. They carry off two pieces.' },
  rat:     { name: 'The Rat', crowd: 99, nerve: 9000, speed: 0.66, sugar: 300, bite: 5, size: 1.0, thick: 9, boss: true,
             tip: 'Afraid of almost nothing. Almost.' }
};

// Trails are lists of cells. Numbers outside the table are where critters walk in from.
const N1 = [[[-2, 2], [14, 2], [14, 5], [3, 5], [3, 8], [13.1, 8]]];
const N2 = [[[19, 1], [2, 1], [2, 9], [15, 9], [15, 5], [10.5, 5]]];
const N3 = [[[-2, 6], [12, 6], [12, 1], [4, 1], [4, 9], [15.5, 9], [15.5, 4.9]]];
const N4 = [
  [[-2, 1], [7, 1], [7, 4], [1, 4], [1, 7], [5, 7], [5, 9.4], [6.7, 9.4]],
  [[19, 1], [10, 1], [10, 4], [16, 4], [16, 7], [12, 7], [12, 9.4], [10.3, 9.4]]
];
const N5 = [
  [[-2, 9], [15, 9], [15, 1], [2, 1], [2, 5], [6.6, 5]],
  [[19, 7], [4.5, 7], [4.5, 3], [12.5, 3], [12.5, 5], [10.4, 5]]
];

// A wave is a list of groups: [critter, how many, seconds between them, when the group starts, which trail]
export const NIGHTS = [
  {
    title: 'Night one', treat: 'cookies', one: 'cookie', many: 'cookies', trails: N1, plate: [15, 8], cloth: 'red', sugar: 130, firstHour: 23,
    drawer: ['scissors', 'teapot'],
    note: ['Made cookies for tomorrow.', 'Somebody spilled the sugar and I am far too tired to find out who.', 'Do not touch them. That means you.'],
    waves: [
      { nerve: 1.1, groups: [['ant', 8, 1.05, 0]] },
      { nerve: 1.35, groups: [['ant', 17, .72, 0]] },
      { nerve: 1.55, groups: [['ant', 12, .62, 0], ['beetle', 2, 3, 5]], meet: 'beetle' },
      { nerve: 1.8, groups: [['ant', 22, .5, 0], ['beetle', 3, 2.8, 6]] },
      { nerve: 2.05, groups: [['beetle', 6, 2.2, 0], ['ant', 20, .48, 6]] },
      { nerve: 2.3, groups: [['ant', 24, .42, 0], ['beetle', 7, 1.9, 3], ['ant', 26, .32, 15]] }
    ]
  },
  {
    title: 'Night two', treat: 'pie', one: 'slice', many: 'slices', trails: N2, plate: [8.6, 5], cloth: 'blue', sugar: 190, firstHour: 22,
    drawer: ['scissors', 'teapot', 'spoon', 'candle'],
    fresh: 'New in the drawer: a <b>spoon</b> with a long reach, and a <b>candle</b>. Things near a candle cast a second beast.',
    note: [['All the cookies made it. I honestly did not expect that.', 'Some of the cookies made it. More than I expected.'], 'Pie tonight. I left you a spoon and a candle, in case you were planning to sit up with it.', 'Why were the scissors next to the teapot?'],
    waves: [
      { nerve: 2.2, groups: [['ant', 18, .65, 0]] },
      { nerve: 2.7, groups: [['ant', 14, .6, 0], ['moth', 4, 1.6, 4]], meet: 'moth' },
      { nerve: 3.3, groups: [['beetle', 6, 2, 0], ['ant', 22, .45, 4]] },
      { nerve: 4, groups: [['ant', 22, .42, 0], ['moth', 6, 1.2, 3], ['beetle', 5, 1.9, 9]] },
      { nerve: 4.8, groups: [['beetle', 11, 1.5, 0], ['ant', 26, .36, 7]] },
      { nerve: 5.7, groups: [['ant', 36, .3, 0], ['moth', 7, 1.1, 5], ['beetle', 7, 1.5, 10]] },
      { nerve: 6.6, groups: [['beetle', 14, 1.25, 0], ['ant', 40, .28, 4], ['moth', 8, 1, 9], ['beetle', 5, 1.1, 20]] }
    ]
  },
  {
    title: 'Night three', treat: 'donuts', one: 'donut', many: 'donuts', trails: N3, plate: [15.5, 3.1], cloth: 'green', sugar: 240, firstHour: 21,
    drawer: ['scissors', 'teapot', 'spoon', 'candle', 'whisk', 'umbrella'],
    fresh: 'New: a <b>whisk</b> that tangles them up, and a <b>drink umbrella</b> whose bats hunt on their own.',
    note: [['The whole pie is still here. There is wax on my good tablecloth.', 'Most of a pie is still a pie. There is wax on my good tablecloth.'], 'Donuts tonight. The cat got in and I cannot find her. If you see a paw, it is after your lamp. It always is.', 'She will bat at anything that glows. ANYTHING.'],
    waves: [
      { nerve: 2.2, groups: [['ant', 22, .5, 0], ['beetle', 4, 2, 5]] },
      { nerve: 2.8, groups: [['roach', 11, 1.15, 0]], meet: 'roach' },
      { nerve: 3.3, groups: [['ant', 24, .42, 0], ['roach', 8, 1, 5]], cat: [8, 19], meet: 'cat' },
      { nerve: 4, groups: [['beetle', 11, 1.4, 0], ['moth', 7, 1.1, 4], ['roach', 8, .9, 10]] },
      { nerve: 4.7, groups: [['roach', 19, .75, 0], ['ant', 30, .32, 6]], cat: [7, 18] },
      { nerve: 5.5, groups: [['beetle', 13, 1.2, 0], ['ant', 34, .28, 4], ['moth', 8, .9, 8]] },
      { nerve: 6.3, groups: [['mouse', 1, 1, 0], ['ant', 32, .3, 2], ['roach', 13, .8, 8]], cat: [10, 22], meet: 'mouse' },
      { nerve: 7.3, groups: [['roach', 22, .6, 0], ['beetle', 14, 1.05, 5], ['mouse', 3, 5, 10], ['moth', 9, .8, 14]], cat: [9, 20, 31] }
    ]
  },
  {
    title: 'Night four', treat: 'cupcakes', one: 'cupcake', many: 'cupcakes', trails: N4, plate: [8.5, 9.4], cloth: 'yellow', sugar: 360, firstHour: 21,
    drawer: ['scissors', 'teapot', 'spoon', 'candle', 'whisk', 'umbrella', 'twigs'],
    fresh: 'New: <b>twigs in a bottle</b>. The stag charges far past its own shadow, through everything in line.',
    note: [['Not one donut missing. I am not going to ask why my whisk smells like octopus.', 'I counted the donuts. I am not going to ask why my whisk smells like octopus.'], 'Cupcakes. And I am sorry, the sugar bag split. There are two trails now.', 'I need the oven tomorrow, so no baking. I am making something big.'],
    waves: [
      { nerve: 1.3, groups: [['ant', 18, .55, 0, 0], ['ant', 18, .55, 6, 1]] },
      { nerve: 1.45, groups: [['firefly', 4, 2.4, 0, 0], ['ant', 24, .45, 1, 0], ['beetle', 5, 1.9, 7, 1]], meet: 'firefly' },
      { nerve: 1.6, groups: [['roach', 12, 1, 0, 1], ['beetle', 8, 1.5, 2, 0], ['moth', 6, 1.1, 6]] },
      { nerve: 1.8, groups: [['ant', 30, .35, 0, 0], ['ant', 30, .35, 2, 1], ['firefly', 6, 1.8, 4, 1]], cat: [9, 20] },
      { nerve: 2, groups: [['beetle', 12, 1.2, 0, 1], ['roach', 13, .9, 3, 0], ['firefly', 5, 1.7, 7, 0]] },
      { nerve: 2.25, groups: [['mouse', 2, 6, 0, 0], ['mouse', 1, 1, 4, 1], ['ant', 34, .32, 2, 0], ['moth', 9, .8, 7]], cat: [11, 23] },
      { nerve: 2.55, groups: [['beetle', 13, 1.05, 0, 0], ['beetle', 13, 1.05, 3, 1], ['firefly', 7, 1.4, 5, 0], ['roach', 12, .8, 11, 1]] },
      { nerve: 2.9, groups: [['mouse', 3, 5, 0, 1], ['ant', 42, .26, 1, 0], ['roach', 16, .7, 6, 1], ['firefly', 7, 1.3, 9, 1], ['mouse', 2, 5, 14, 0], ['moth', 9, .8, 12]], cat: [10, 21, 32] }
    ]
  },
  {
    title: 'Night five', treat: 'cake', one: 'slice', many: 'slices', trails: N5, plate: [8.5, 5], cloth: 'party', sugar: 420, firstHour: 19,
    drawer: ['scissors', 'teapot', 'spoon', 'candle', 'whisk', 'umbrella', 'twigs'],
    note: ['The cake took me six hours. It is for tomorrow. It is important.', 'I heard scratching behind the stove. Something big.', 'I know you will sit up with it. You always do. Thank you.'],
    waves: [
      { nerve: 2, groups: [['ant', 32, .38, 0, 0], ['beetle', 6, 1.7, 6, 0]] },
      { nerve: 2.4, groups: [['roach', 15, .85, 0, 1], ['ant', 24, .4, 4, 0]] },
      { nerve: 2.8, groups: [['beetle', 13, 1.15, 0, 0], ['moth', 9, .9, 4], ['firefly', 5, 1.8, 6, 1]], cat: [11] },
      { nerve: 3.2, groups: [['ant', 38, .28, 0, 0], ['ant', 26, .36, 5, 1], ['roach', 12, .8, 10, 1]] },
      { nerve: 3.6, groups: [['mouse', 3, 5, 0, 0], ['firefly', 8, 1.5, 3, 1], ['beetle', 10, 1.2, 8, 0]], cat: [9, 20] },
      { nerve: 4.2, groups: [['roach', 26, .52, 0, 1], ['beetle', 13, 1.05, 4, 0], ['moth', 11, .7, 8]] },
      { nerve: 4.8, groups: [['ant', 52, .2, 0, 0], ['ant', 36, .26, 4, 1], ['firefly', 9, 1.3, 7, 0], ['mouse', 3, 5, 12, 1]], cat: [11, 23] },
      { nerve: 5.5, groups: [['beetle', 22, .8, 0, 0], ['roach', 20, .6, 5, 1], ['mouse', 4, 4, 10, 0]], cat: [9, 20, 31] },
      { nerve: 6.2, groups: [['mouse', 6, 3.2, 0, 1], ['ant', 56, .19, 2, 0], ['moth', 12, .7, 8], ['firefly', 10, 1.2, 10, 1], ['beetle', 16, .85, 14, 0]], cat: [10, 21, 32] },
      { nerve: 6.6, groups: [['rat', 1, 1, 2, 0], ['ant', 36, .35, 0, 0], ['roach', 16, .8, 14, 1], ['beetle', 12, 1.2, 22, 0], ['ant', 36, .3, 34, 1], ['mouse', 3, 5, 42, 1]],
        cat: [12, 22, 32, 42, 52, 62, 72, 82], meet: 'rat' }
    ]
  }
];

export const ENDING = ['Good morning.', 'There are candles on this cake because it is your birthday. You sat up all week guarding your own cake.', 'Now eat something, and wipe the table.'];

// One magnet is picked off the fridge after each night. They last for the rest of the week.
export const MAGNETS = {
  bulb:     { name: 'Brighter bulb', text: 'Beasts cast by your lamp scare 25% harder.' },
  tall:     { name: 'Long shadows', text: 'Every shadow stretches 20% farther.' },
  gossip:   { name: 'Gossip', text: 'Stampedes spread 60% more fear.' },
  tooth:    { name: 'Sweet tooth', text: 'Every critter drops 25% more sugar.' },
  butter:   { name: 'Butterfingers', text: 'Thieves carry dessert at half speed.' },
  espresso: { name: 'Espresso', text: 'Beasts strike 18% faster.' },
  second:   { name: 'Second helping', text: 'Two extra pieces on the plate every night.' },
  deep:     { name: 'Pitch dark', text: 'Overlapping shadows scare twice as much extra.' },
  jar:      { name: 'Full sugar jar', text: 'Start every night with 90 more sugar.' },
  catnip:   { name: 'Catnip', text: 'The cat hits twice as hard and leaves your things standing.' }
};
