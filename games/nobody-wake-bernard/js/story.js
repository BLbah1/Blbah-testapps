// Everything anybody whispers. n = Nod, e = Eight, b = Bernard, m = his mum, o = the other watchman, w = words on a note, c = plain telling
// a line: [who, words, face?, extra?]
export const OPEN = [
  { cam: [26.2, 13.2, 16], say: 'This is Bernard.' },
  { cam: [26.2, 13.2, 16], say: 'No. The hill.' },
  { cam: [26, 14.2, 52], say: 'He lay down for a quick nap. That was a thousand years ago.', slow: 1 },
  { cam: [13.5, 8.2, 19], say: 'We built a town on him. It’s warm, and it only shakes when he snores.' },
  { cam: [42, 8.6, 21], say: 'If he ever wakes up, four hundred people fall out of bed.' },
  { cam: [28.6, 13.2, 12], say: 'So somebody has to stay up and keep things quiet. That’s me. I’m the night watch.', nod: [26.3, 11.35] },
  { cam: [28.6, 13.2, 12], say: 'It’s a very easy job.', nod: [26.3, 11.35] },
  { pic: 's_valley', cam: [30, 12, 40], say: 'Then, tonight, something down in the valley started to tick.', tick: 1, slow: 1 },
];
export const SAY = {
  foot: {
    start: [
      ['n', 'Is something ticking?', 'worry'],
      { spawn: 1 },
      ['n', 'It’s got legs.', 'wide'],
      { look: 'gate' },
      ['n', 'That’s the way to his ear. If one of those gets up there and rings, he’ll wake up.', 'worry'],
      { look: 'clock' },
      ['n', 'There’s a big button on its head. I wonder what that does.', 'idle'],
    ],
    after: {
      1: [
        ['n', 'He’s snoring. Good boy.', 'happy'],
        ['n', 'Those Z’s are still warm. We stuff pillows with them.', 'smile'],
      ],
      2: [
        { eight: 'in' },
        ['n', 'One more.', 'mad'],
        ['e', 'Wait! Don’t jump on me. Everybody jumps on me.', 'wide'],
        ['n', 'You’re an alarm clock.', 'low'],
        ['e', 'I know. I hate mornings.', 'sad'],
        ['n', 'What time are you set for?', 'idle'],
        ['e', 'Eight.', 'half'],
        ['n', 'It says eight now.', 'low'],
        ['e', 'It always says eight. I’m not broken. I’m just very early.', 'half'],
        ['n', 'Stay behind me.', 'smile'],
      ],
      4: [
        ['e', 'Have you noticed they never look where they’re going?', 'open'],
        ['n', 'They’re clocks. They only look forward.', 'idle'],
        ['e', 'That’s quite sad.', 'sad'],
      ],
    },
    end: [
      ['n', 'This one’s got a note tied to it.', 'idle'],
      ['w', 'Wake up.'],
      ['n', 'Rude.', 'low'],
      ['e', 'You shouldn’t read those. They’re private.', 'wide'],
      ['n', 'You’ve got one too.', 'idle'],
      ['e', 'Mine’s the most private.', 'low'],
    ],
  },
  knee: {
    start: [
      ['e', 'That was only the seven o’clocks.', 'low'],
      ['n', 'There are more?', 'wide'],
      ['e', 'There’s a seven-oh-five.', 'half'],
    ],
    after: {
      1: [
        ['n', 'When he breathes out, the wind gets in my cap.', 'smile'],
        ['e', 'Is that good?', 'open'],
        ['n', 'It’s the best part of the job.', 'happy'],
      ],
      2: [
        ['e', 'When do you sleep?', 'open'],
        ['n', 'When it’s morning.', 'low'],
        ['e', 'When’s that?', 'open'],
        ['n', 'There hasn’t been one yet.', 'yawn'],
      ],
      3: [
        ['e', 'What’s that stripy road down in the valley?', 'open'],
        ['n', 'The long road. It was here before us. It goes to the blue mountain.', 'idle'],
        ['n', 'It’s very soft, for a road.', 'smile'],
      ],
    },
    end: [
      ['w', 'Wake up (for real this time).'],
      ['n', 'Somebody’s cross.', 'low'],
      ['e', 'It gets worse.', 'low'],
    ],
  },
  hand: {
    bird: [
      ['n', 'There’s a BIRD in that one!', 'wide'],
      ['e', 'It flies straight to his ear. Jump on it! Or let a pillow get it.', 'wide'],
    ],
    start: [
      ['n', 'Mind the fingers. He drums them when he’s dreaming.', 'idle'],
      ['e', 'What does he dream about?', 'open'],
      ['n', 'Drums.', 'low'],
    ],
    after: {
      1: [
        ['e', 'There’s a string on his finger.', 'open'],
        ['n', 'People do that so they don’t forget something.', 'idle'],
        ['e', 'What did he forget?', 'open'],
        ['n', 'He’s forgotten.', 'low'],
      ],
      3: [
        ['n', 'My mum was the night watch. And her mum. Nobody in my family has ever slept.', 'low'],
        ['e', 'That’s the saddest thing I’ve ever heard. And I’m an alarm clock.', 'sad'],
      ],
    },
    end: [
      ['w', 'You said FIVE MORE MINUTES.'],
      ['n', 'Who keeps sending you lot?', 'mad'],
      ['e', 'Nobody sent us.', 'low'],
      ['e', 'He set us himself. Before he lay down. Every single one, with his own thumb.', 'sad'],
      ['n', 'Bernard wants to wake up?', 'wide'],
      ['e', 'He put the big clock right across the valley, so he’d have to get out of bed to turn it off.', 'half'],
      ['n', 'So why isn’t he up?', 'worry'],
      ['e', 'Somebody keeps pressing snooze.', 'low'],
      ['n', '…', 'low'],
    ],
  },
  belly: {
    start: [
      ['n', 'I’m only doing my job.', 'low'],
      ['e', 'Me too. It’s awful.', 'sad'],
    ],
    rumble: [
      ['n', 'What was THAT?', 'wide'],
      ['e', 'He missed breakfast.', 'half'],
      ['n', 'Which one?', 'idle'],
      ['e', 'All of them.', 'low'],
    ],
    after: {
      1: [['e', 'The wristwatches go under the covers. Look for the lump.', 'open']],
      3: [
        ['n', 'If he sits up, everybody falls off. Four hundred people. And a goose.', 'worry'],
        ['e', 'I know.', 'sad'],
        ['n', 'She’s a very old goose.', 'low'],
      ],
    },
    end: [
      ['w', 'Get up. You PROMISED.'],
      ['n', 'Promised who?', 'open'],
      ['e', 'I’m only a clock.', 'low'],
    ],
  },
  beard: {
    start: [
      ['n', 'Nobody’s combed this since the comb went in.', 'idle'],
      ['e', 'Is that a biscuit?', 'open'],
      ['n', 'It’s older than the town. We don’t talk about it.', 'low'],
    ],
    grand: [
      ['e', 'Oh no. Grandfathers.', 'wide'],
      ['n', 'Can I jump on those?', 'idle'],
      ['e', 'You can try. They don’t really nap. They just sit down for a bit.', 'half'],
    ],
    after: {
      3: [
        ['n', 'Is it me, or is it getting lighter?', 'open'],
        ['e', 'It’s you.', 'half'],
        ['e', 'It’s not you.', 'wide'],
      ],
    },
    end: [
      ['w', 'She’ll be waiting.'],
      ['n', 'Who’s she?', 'open'],
      ['e', 'You’ve got a really lovely hat.', 'happy'],
    ],
  },
  face: {
    start: [
      ['n', 'I’ve lived on him my whole life, and I’ve never seen his face.', 'open'],
      ['e', 'What do you think?', 'open'],
      ['n', 'He looks like somebody who’s late for something.', 'worry'],
    ],
    after: {
      1: [
        ['e', 'They’ve got their shoes on. On his face.', 'wide'],
        ['n', 'Animals.', 'mad'],
      ],
      2: [
        ['b', '…two eggs…'],
        ['n', 'He talks!', 'wide'],
        ['e', 'He’s hungry.', 'sad'],
      ],
      4: [
        ['n', 'What if he’s nice?', 'worry'],
        ['e', 'What if he is?', 'open'],
      ],
    },
    end: [
      ['w', 'She’s making eggs.'],
      ['n', 'Eight. Who is she?', 'mad'],
      ['e', 'There’s one more lot after this. And then it’s me.', 'low'],
    ],
  },
  ear: {
    start: [
      ['n', 'Everybody’s asleep. The whole town. Even the goose.', 'idle'],
      ['e', 'These are the seven forty-fives. They’re the loud ones.', 'wide'],
    ],
    after: {
      2: [
        ['e', 'Nod? If it gets to eight, will you jump on me too?', 'sad'],
        ['n', '…', 'low'],
        ['n', 'I’ll do it gently.', 'low'],
      ],
    },
    town: [
      ['e', 'What’s that noise?', 'wide'],
      ['n', 'That’s our clock. That’s the TOWN clock!', 'wide'],
      ['e', 'It’s quarter to eight everywhere, Nod.', 'sad'],
    ],
    end: [
      ['w', 'IT’S YOUR MOTHER, BERNARD.'],
      ['n', '…', 'open'],
      ['e', 'They’ve all stopped. It’s seven fifty-nine.', 'half'],
      { look: 'valley' },
      ['n', 'Eight. The blue mountain, at the end of the road.', 'open'],
      ['e', 'The one with the chair?', 'half'],
      ['n', 'Mountains don’t have chairs.', 'low'],
      ['e', 'No.', 'low'],
      ['n', 'He set four hundred alarms so he wouldn’t be late for his mum. And we pressed snooze. For a thousand years.', 'worry'],
      ['e', 'You can read mine now.', 'half'],
      ['w', '8:00. Please.'],
      ['n', 'Right.', 'mad'],
      ['e', 'What about the town?', 'wide'],
      ['n', 'He’s got a pillow, hasn’t he?', 'smile'],
    ],
  },
  eight: {
    start: [
      ['c', 'I carried them all up to the pillow. Four hundred people, eighty-one houses and a goose. Nobody woke up. I’m very good at my job.'],
      ['n', 'Ready?', 'smile'],
      ['e', 'No.', 'wide'],
      ['n', 'One problem. The towers don’t know we’ve changed our minds.', 'worry'],
      ['e', 'But you built them.', 'open'],
      ['n', 'I know. I built them really well.', 'low'],
    ],
    hits: [
      'I’m fine.',
      'That one had feathers in it.',
      'Is it eight yet?',
      'So… soft…',
      'Your aim is very good. Unfortunately.',
      'I can’t feel my bell.',
    ],
    gate: [
      ['e', 'This is my bit.', 'open'],
      { ding: 1 },
      ['e', '…', 'half'],
      ['n', 'Was that it?', 'low'],
      ['e', 'That was all of it.', 'sad'],
      { ding: 2 },
      ['e', 'I’ve only got the one bell.', 'sad'],
      ['n', 'It’s all right.', 'smile'],
      ['n', 'Cover your ears.', 'mad'],
    ],
  },
};
export const FIN = {
  wake: [
    ['b', '…what time is it?'],
    ['n', 'Eight.'],
    ['e', 'Yes?'],
    ['b', 'Eight… o’clock?'],
    ['b', 'Oh no.'],
    ['b', 'The EGGS.'],
  ],
  sit: [
    ['c', 'He sat up. It took a while. And behind him, for the first time ever, there was a morning.'],
    ['b', 'Is that… a town? On my pillow?'],
    ['n', 'Yes. Please don’t roll over.'],
    ['b', 'I’ll carry it.'],
  ],
  mum: [
    ['c', 'It’s a long way across the valley. It took him four steps.'],
    ['o', 'SHHH!'],
    ['o', 'Keep it down! Do you know how long it took to get her off?'],
    ['n', 'You too?'],
    ['o', 'A thousand years. You?'],
    ['n', 'A thousand years.'],
    ['o', 'I’m so tired.'],
    ['n', 'Me too.'],
  ],
  up: [
    ['m', 'I wasn’t asleep. I was resting my eyes.'],
    ['m', 'You’re late.'],
    ['b', 'Sorry, Mum.'],
    ['m', 'I made you a scarf while I waited.'],
    ['b', 'It’s a bit long.'],
    ['m', 'You were a bit late.'],
  ],
  eggs: [
    ['m', 'Sit. Eat.'],
    ['c', 'The eggs were stone cold. He had nine.'],
  ],
  last: [
    ['c', 'And it was morning, so I sat down. Just for a second.'],
    ['e', 'It’s gone eight. Should I…?'],
    ['m', 'Let them sleep.'],
    ['m', 'Five more minutes.'],
  ],
};
export const LOST = ['…five more minutes…', '…mmf. not yet…', '…tell the bird to stop…', '…is it Tuesday…', '…I’m up, I’m up…'];
export const DREAMS = [
  '…no, let the goose drive…',
  '…five of those please, the big ones…',
  '…who put the stairs there…',
  '…I didn’t do it. I ate it…',
  '…it’s not a hat, it’s a pie…',
  '…tell the moon I said hello…',
  '…that’s not my leg…',
  '…I can’t marry you, you’re a spoon…',
  '…left at the big toe…',
  '…shh, the chairs are asleep…',
  '…no more buttons, thank you…',
  '…the cheese is looking at me…',
  '…ten, nine, eight, nine, ten…',
  '…soup. SOUP…',
  '…I’m the mayor of Tuesday…',
  '…put it back in the whale…',
  '…why is the bath so proud…',
  '…she’s a very old goose…',
];
export const OUCH = ['Ow. Quietly, ow.', 'Mmf!', 'Ow ow ow. Shh.', 'That’s my good foot.', 'I felt that.'],
  RUNG = ['No no no. Shhh.', 'Shh, shh. Back to sleep.', 'It was nothing. Go to sleep.', 'Sorry, Bernard.'];
export const PLACE = {
  foot: 'His foot',
  knee: 'His knee',
  hand: 'His hand',
  belly: 'His belly',
  beard: 'His beard',
  face: 'His face',
  ear: 'His ear',
  eight: 'His ear, again',
};
export const TOW = {
  pillow: ['Pillow thrower', 'Throws pillows at clocks. You can bounce on it.'],
  yarn: ['Basket of wool', 'Tangles their legs, so they walk slowly.'],
  sheep: ['Counting sheep', 'They jump the fence and bowl clocks over. You can jump on them.'],
  cat: ['Cat', 'Sits on the biggest clock and won’t get off. Stroke it and it works twice as fast.'],
  book: ['Very boring book', 'Every clock that can hear it gets weaker. Some nod off.'],
  lamp: ['Night light', 'Z’s float into it by themselves, and towers near it work faster.'],
};
export const PATCH = {
  pockets: ['Deeper pockets', 'Start every level with 40 more Z’s.'],
  deep: ['A deeper sleep', 'He can sleep through 2 more rings.'],
  loud: ['Louder snoring', 'More Z’s in every breath.'],
  hands: ['Longer arms', 'Catch Z’s from further away.'],
  shoes: ['Faster slippers', 'You run faster.'],
  wind: ['Second wind', 'Jump once more in the air.'],
  socks: ['Springy socks', 'You jump higher.'],
  nap: ['Heavy eyelids', 'Clocks you jump on sleep for longer.'],
  heavy: ['Big supper', 'Your jumps hit harder.'],
  bowl: ['Strike!', 'Kicked clocks hit the others much harder.'],
  yawn: ['A catching yawn', 'Bounce on 4 clocks in a row and everyone nearby nods off.'],
  cheap: ['Sewing kit', 'Everything costs 10% less.'],
  feather: ['More feathers', 'Pillow throwers are faster.'],
};
