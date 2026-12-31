// What each word does to a thing. If it says so, it is so.

export const WORDS = {
  // words you can put on almost anything
  'SELF-RAISING': { tint: '#d8a24a', about: 'Floats up. Peel it off and it falls.', you: 'You float up. Steer gently.' },
  'FAMILY SIZE': { tint: '#e4502b', about: 'More than twice as big, and heavier.', you: 'You are enormous. Mind your head.' },
  'TRAVEL SIZE': { tint: '#19888a', about: 'Tiny. Fits in a bag.', you: 'You are tiny. Everything else is not.' },
  SPRING: { tint: '#2c9ad0', about: 'Land on it and you fly.', you: 'You bounce. You do not stop.' },
  HEAVY: { tint: '#3b3b44', about: 'Weighs a ton. Nothing moves it.', you: 'You weigh a ton. Wind gives up.' },
  FROZEN: { tint: '#5fb7e8', about: 'Stays exactly where it is. Even in the air.', you: 'You stay exactly where you are.' },
  'FREE-RANGE': { tint: '#7a9a3a', about: 'Goes for a walk.', you: 'Your legs have their own ideas.' },
  LIGHT: { tint: '#f4c021', about: 'Shines, and weighs nothing.', you: 'You shine, and weigh nothing.' },
  FRAGILE: { tint: '#c8262b', about: 'One knock and it is in pieces.', you: 'Do not fall. Do not trip. Do not sneeze.' },
  'THIS WAY UP': { tint: '#8a5a2a', about: 'Its floor is now the ceiling.', you: 'Your floor is now the ceiling.' },
  // words that belong to the story
  CLOSED: { tint: '#c8262b', story: 1, about: 'Shuts things.', you: 'You are closed.' },
  'OUT OF ORDER': { tint: '#c8262b', story: 1, about: 'Stops machines.', you: 'You feel a bit off.' },
  STAFF: { tint: '#1c5f9c', story: 1, about: 'Staff doors like it.', you: 'You work here now.' },
  NOT: { tint: '#c8262b', story: 1, about: 'Turns a sign around.', you: 'You are not.' },
  MAY: { tint: '#8a5a2a', story: 1, about: 'Makes things doubtful.', you: 'You may be here.' },
  MANAGER: { tint: '#1c5f9c', story: 1, about: 'Whoever wears it is in charge.', you: 'You are in charge.' },
  FAMILY: { tint: '#e4502b', story: 1, about: 'Not for sale.', you: 'You already were.' },
  SIZE: { tint: '#e4502b', story: 1, about: 'It has one.', you: 'You have one.' },
  FREE: { tint: '#7a9a3a', story: 1, about: 'Costs nothing. Belongs to nobody.', you: 'You are free. Nice, isn’t it.' },
  RANGE: { tint: '#7a9a3a', story: 1, about: 'Has one.', you: 'You contain a range.' },
  FRESH: { tint: '#5fb7e8', story: 1, about: 'Never goes off.', you: 'You are fresh.' },
  RETIRED: { tint: '#8a4fb0', story: 1, about: 'Done. Feet up.', you: 'You are 40 years too early.' },
};
export const TEAR = { 'FAMILY SIZE': ['FAMILY', 'SIZE'], 'FREE-RANGE': ['FREE', 'RANGE'] };
export const isPhysical = w => !!w && !WORDS[w].story;
