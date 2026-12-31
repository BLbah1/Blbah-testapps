// Everything the game knows about: towers, visitors, the five years, A/B tests and what people say.
// Distances are in page units (the page is 20 wide and 12 tall), times in seconds.

export const W = 20, H = 12;

// A tower is something a website does to you. Lists are for version 1, 2 and 3.
export const TOWERS = {
  popup: {
    name: 'Pop-up', since: 0, cost: 50, stat: 'annoys',
    does: 'Throws little windows at whoever is closest to the button.',
    trait: 'Every pop-up opens two more.',
    says: ['You are visitor number 1,000,000!', 'You won again!', 'You can’t stop winning!'],
    range: [3.4, 3.7, 4.1], every: [0.9, 0.84, 0.78], hit: [10, 17, 28], prices: [0, 0.9, 2.4]
  },
  terms: {
    name: 'Terms and conditions', since: 0, cost: 60,
    does: 'Covers the floor in paper. Everyone who steps on it has to read it.',
    trait: 'The terms keep changing. Every few seconds readers start again.',
    says: ['12 pages', '94 pages', '94 pages, updated just now'],
    range: [2.1, 2.45, 2.9], slow: [0.56, 0.46, 0.36], drain: [4, 8, 15]
  },
  captcha: {
    name: 'Captcha', since: 1, cost: 90,
    does: 'Grabs the most patient person around and holds on.',
    trait: 'Tests three people at once.',
    says: ['Pick the traffic lights', 'Pick the squares with regret', 'Prove you have a soul'],
    range: [2.8, 3.1, 3.5], hold: [2.6, 3.1, 3.7], drain: [15, 28, 52], slots: [1, 2, 3]
  },
  fake: {
    name: 'Fake button', since: 1, cost: 100,
    does: 'Looks more like the button than the button. People go and click it instead.',
    trait: 'Nobody can look away. Fools twelve at a time.',
    says: ['CANCEL (ad)', 'CANCEL HERE (ad)', 'THE REAL CANCEL (ad)'],
    range: [3.8, 4.4, 5.1], clicks: [2, 3, 4], hit: [12, 22, 42], slots: [5, 8, 12]
  },
  spinner: {
    name: 'Loading', since: 2, cost: 110,
    does: 'Everyone in the circle freezes and waits.',
    trait: 'Stops at 99%. Frozen people lose patience twice as fast.',
    says: ['Loading…', 'Almost there…', '99%'],
    range: [2.6, 3, 3.5], every: [6, 5.4, 4.8], freeze: [1.4, 1.7, 2.1], hit: [10, 19, 36]
  },
  puppy: {
    name: 'Sad puppy', since: 2, cost: 140,
    does: 'One look from far away. Emotional damage.',
    trait: 'People nearby feel bad as well.',
    says: ['He’ll miss you', 'He’s waiting by the door', 'His name is Biscuit'],
    range: [6, 7, 8.5], every: [3.1, 2.9, 2.7], hit: [80, 150, 290]
  },
  cookie: {
    name: 'Cookies', since: 3, cost: 120,
    does: 'Rolls a cookie through the whole crowd. They must all accept.',
    trait: 'The cookie comes back.',
    says: ['We use cookies', 'We use 1,412 cookies', 'We are cookies'],
    range: [6.5, 7.5, 9], every: [3.4, 3.1, 2.8], hit: [24, 45, 84]
  },
  offer: {
    name: 'Wait! Offer', since: 3, cost: 130,
    does: 'Throws everyone back, away from the button.',
    trait: 'So good they forget where they were going.',
    says: ['WAIT! 10% off', 'WAIT!! 50% off', 'WAIT!!! We’ll pay you'],
    range: [2.9, 3.2, 3.6], every: [5.4, 5, 4.5], push: [3, 3.6, 4.4], hit: [15, 29, 55]
  },
  ai: {
    name: 'AI assistant', since: 4, cost: 180,
    does: 'Answers a question nobody asked, then passes it on to the next person.',
    trait: 'Sometimes it makes up a button that doesn’t exist.',
    says: ['Happy to help you stay!', 'Great question!', 'You’re absolutely right!'],
    range: [4.6, 5.2, 6], every: [1.15, 1.05, 0.95], hit: [24, 44, 84], chain: [5, 7, 10]
  }
};
export const ORDER = Object.keys(TOWERS);
export const UPDATE = [0, 0.9, 1.8]; // price of version 2 and 3, as a share of the first price

// Visitors. Patience is their health. When it runs out they stay subscribed, and they pay.
export const KINDS = {
  arrow: { name: 'Visitor', hp: 30, speed: 1.9, r: 0.34, pay: 5, takes: 1,
    tip: 'Just wants to cancel. Goes straight for the button.' },
  lag: { name: 'Dial-up', hp: 44, speed: 0.62, r: 0.34, pay: 6, takes: 1, blink: 1.5, jump: 2.2,
    tip: 'Hangs, then catches up all at once.' },
  hand: { name: 'Clicker', hp: 52, speed: 1.7, r: 0.36, pay: 8, takes: 1,
    tip: 'Stops, points, and lunges. Move when the finger comes up.' },
  big: { name: 'Grandma', hp: 230, speed: 1.02, r: 0.62, pay: 22, takes: 2, heavy: 0.3,
    tip: 'Has all day.' },
  block: { name: 'Ad blocker', hp: 76, speed: 1.75, r: 0.38, pay: 12, takes: 1, shield: 5,
    tip: 'Shrugs off five pop-ups, cookies or answers. Nothing blocks a puppy.' },
  grab: { name: 'Grabber', hp: 84, speed: 2.4, r: 0.38, pay: 12, takes: 1,
    tip: 'Doesn’t click. Holds the button still so the others can.' },
  bot: { name: 'Cancel bot', hp: 26, speed: 2.9, r: 0.28, pay: 3, takes: 1, cold: true,
    tip: 'An app that cancels things for you. No feelings, and it can’t pass a captcha.' },
  mom: { name: 'Mom', hp: 1500, speed: 0.72, r: 0.66, pay: 60, takes: 0, heavy: 0.2,
    tip: 'She’s been paying for this since 1998.' },
  law: { name: 'The regulator', hp: 7500, speed: 0.6, r: 0.95, pay: 400, takes: 4, heavy: 0.08,
    tip: 'Stamps your towers shut. One click from him counts as four.' }
};

// A month is a list of groups: [who, how many, seconds between them, when the group starts, which gate]
// grit multiplies everybody's patience.
export const ERAS = [
  {
    year: 1998, months: ['Jan 1998', 'Jun 1998', 'Oct 1998', 'Mar 1999', 'Aug 1999', 'Dec 31, 1999'],
    money: 180, lives: 10, start: [16.6, 8.6],
    gates: [[0, 6, 1, 0]],
    walls: [[7.6, 4.5, 4.8, 2.6, 'works'], [14.6, 1.1, 3.4, 1.5, 'counter'], [2.6, 9.2, 2.6, 1.4, 'mail']],
    waves: [
      { grit: 0.9, groups: [['arrow', 7, 1.6, 0, 0]] },
      { grit: 1.05, groups: [['arrow', 12, 1.05, 0, 0]] },
      { grit: 1.35, groups: [['arrow', 9, 1, 0, 0], ['lag', 5, 1.8, 4, 0]], meet: 'lag' },
      { grit: 1.55, groups: [['arrow', 16, 0.75, 0, 0], ['lag', 5, 1.8, 6, 0]] },
      { grit: 1.8, groups: [['lag', 9, 1.2, 0, 0], ['arrow', 18, 0.6, 4, 0]] },
      { grit: 2.05, y2k: 17, groups: [['arrow', 20, 0.6, 0, 0], ['lag', 8, 1.2, 5, 0], ['arrow', 14, 0.4, 16, 0]] }
    ]
  },
  {
    year: 2007, months: ['Feb 2007', 'May 2007', 'Aug 2007', 'Nov 2007', 'Mar 2008', 'Jan 1, 2009'],
    money: 320, lives: 10, start: [10, 9.6],
    gates: [[0, 3, 1, 0], [20, 3, -1, 0]],
    walls: [[4.6, 5, 3, 2.8, 'reflect'], [12.4, 5, 3, 2.8, 'beta'], [8.7, 1.2, 2.6, 1.3, 'badge']],
    waves: [
      { grit: 1.6, groups: [['arrow', 9, 0.95, 0, 0], ['arrow', 9, 0.95, 2, 1]] },
      { grit: 2.4, groups: [['arrow', 10, 0.8, 0, 0], ['hand', 4, 2.2, 4, 1]], meet: 'hand' },
      { grit: 3.4, groups: [['hand', 5, 1.8, 0, 0], ['arrow', 18, 0.6, 2, 1]] },
      { grit: 4.1, groups: [['lag', 8, 1.2, 0, 0], ['hand', 7, 1.4, 3, 1], ['arrow', 14, 0.6, 8, 0]] },
      { grit: 5.6, groups: [['arrow', 24, 0.45, 0, 1], ['hand', 8, 1.3, 3, 0], ['hand', 5, 1.3, 13, 1]] },
      { grit: 6.2, groups: [['arrow', 22, 0.45, 0, 0], ['arrow', 22, 0.45, 2, 1], ['hand', 8, 1.2, 8, 0], ['lag', 8, 1, 11, 1], ['hand', 6, 1, 18, 1]] }
    ]
  },
  {
    year: 2014, months: ['Jan 2014', 'Apr 2014', 'Jul 2014', 'Nov 2014', 'Feb 2015', 'Jun 2015', 'Mother’s Day'],
    money: 520, lives: 10, start: [10, 10.4],
    gates: [[0, 6, 1, 0], [10, 0, 0, 1], [20, 6, -1, 0]],
    walls: [[3.6, 4.4, 2.6, 3.2, 'card1'], [8.7, 4.4, 2.6, 3.2, 'card2'], [13.8, 4.4, 2.6, 3.2, 'card3']],
    waves: [
      { grit: 1.5, groups: [['arrow', 16, 0.7, 0, 0], ['hand', 5, 1.6, 4, 1]] },
      { grit: 1.9, groups: [['big', 2, 5, 0, 1], ['arrow', 18, 0.55, 2, 2]], meet: 'big' },
      { grit: 3.5, groups: [['hand', 9, 1.14, 0, 0], ['hand', 7, 1.14, 4, 2], ['arrow', 18, 0.48, 8, 1]] },
      { grit: 4.7, groups: [['big', 4, 3.07, 0, 0], ['big', 3, 3.51, 5, 2], ['arrow', 29, 0.39, 4, 1]] },
      { grit: 5.9, groups: [['arrow', 34, 0.35, 0, 2], ['hand', 13, 0.88, 4, 0], ['big', 5, 2.46, 9, 1]] },
      { grit: 7.3, groups: [['big', 5, 2.24, 0, 1], ['hand', 14, 0.77, 3, 2], ['arrow', 41, 0.29, 7, 0], ['lag', 14, 0.69, 14, 2]] },
      { grit: 9.6, groups: [['mom', 1, 1, 2, 1], ['arrow', 34, 0.51, 7, 0], ['arrow', 34, 0.51, 9, 2], ['hand', 13, 1.01, 15, 1], ['big', 6, 2.54, 20, 0]], meet: 'mom' }
    ]
  },
  {
    year: 2020, months: ['Jan 2020', 'Jun 2020', 'Oct 2020', 'Feb 2021', 'Jul 2021', 'Nov 2021', 'Jan 1, 2022'],
    money: 760, lives: 10, start: [10, 6],
    gates: [[0, 2.2, 1, 0], [20, 9.8, -1, 0], [20, 2.2, -1, 0], [0, 9.8, 1, 0]],
    walls: [[5.2, 2.6, 3.2, 2.2, 'blob1'], [11.6, 7.2, 3.2, 2.2, 'blob2'], [12.6, 1.8, 2.2, 2, 'plant'], [5.2, 8.2, 2.2, 2, 'quote']],
    waves: [
      { grit: 4.6, groups: [['arrow', 18, 0.6, 0, 0], ['arrow', 16, 0.6, 3, 1]] },
      { grit: 6.2, groups: [['block', 6, 1.5, 0, 0], ['arrow', 20, 0.5, 2, 1]], meet: 'block' },
      { grit: 7.4, groups: [['grab', 4, 2.29, 3, 1], ['arrow', 24, 0.43, 0, 0], ['hand', 9, 1.05, 6, 2]], meet: 'grab' },
      { grit: 8, groups: [['block', 12, 0.82, 0, 3], ['big', 5, 2.56, 2, 0], ['grab', 5, 1.83, 8, 2]] },
      { grit: 10, groups: [['arrow', 43, 0.29, 0, 1], ['block', 11, 0.8, 3, 0], ['grab', 6, 1.61, 9, 3], ['hand', 11, 0.8, 12, 2]] },
      { grit: 10.4, groups: [['big', 7, 1.8, 0, 2], ['block', 14, 0.65, 3, 3], ['hand', 13, 0.8, 8, 0], ['grab', 5, 1.5, 13, 1]] },
      { grit: 11, groups: [['arrow', 60, 0.21, 0, 0], ['arrow', 60, 0.21, 3, 1], ['block', 18, 0.57, 6, 2], ['big', 9, 1.63, 9, 3], ['grab', 11, 1.14, 13, 0], ['hand', 18, 0.65, 18, 2]] }
    ]
  },
  {
    year: 2026, months: ['Jan 2026', 'Mar 2026', 'May 2026', 'Jul 2026', 'Sep 2026', 'Nov 2026', 'Dec 2026', 'The last day'],
    money: 1100, lives: 10, start: [10, 9.2],
    gates: [[0, 6, 1, 0], [20, 6, -1, 0], [10, 0, 0, 1], [3, 12, 0, -1], [17, 12, 0, -1]],
    walls: [[8.4, 4.4, 3.2, 2.2, 'prompt'], [3.2, 3, 2.4, 1.9, 'glass1'], [14.4, 3, 2.4, 1.9, 'glass2'], [5.4, 8, 1.8, 1.6, 'glass3'], [12.8, 8, 1.8, 1.6, 'glass4']],
    waves: [
      { grit: 6.8, groups: [['arrow', 24, 0.5, 0, 0], ['block', 8, 1.1, 2, 1], ['hand', 7, 1.2, 6, 2]] },
      { grit: 7.8, groups: [['bot', 29, 0.27, 0, 2], ['bot', 22, 0.27, 8, 0], ['arrow', 20, 0.48, 4, 1]], meet: 'bot' },
      { grit: 8.8, groups: [['big', 6, 1.9, 0, 0], ['grab', 6, 1.5, 3, 3], ['bot', 34, 0.24, 8, 4], ['hand', 10, 0.9, 10, 1]] },
      { grit: 10.6, groups: [['block', 18, 0.57, 0, 1], ['block', 13, 0.57, 4, 2], ['arrow', 44, 0.26, 6, 0], ['grab', 8, 1.23, 12, 4]] },
      { grit: 13.8, groups: [['bot', 55, 0.16, 0, 0], ['bot', 55, 0.16, 4, 1], ['big', 8, 1.6, 5, 2], ['hand', 16, 0.61, 11, 3], ['grab', 4, 2, 9, 4]] },
      { grit: 14.6, groups: [['big', 9, 1.3, 0, 1], ['block', 19, 0.5, 3, 0], ['grab', 8, 1.1, 8, 2], ['hand', 13, 0.7, 11, 4], ['arrow', 50, 0.2, 14, 3]] },
      { grit: 15, groups: [['arrow', 62, 0.18, 0, 0], ['bot', 66, 0.13, 5, 1], ['big', 9, 1.3, 8, 2], ['block', 19, 0.48, 11, 3], ['grab', 9, 1, 15, 4], ['hand', 16, 0.58, 20, 0]] },
      { grit: 16.5, groups: [['law', 1, 1, 0, 2], ['arrow', 47, 0.39, 5, 0], ['bot', 47, 0.31, 14, 1], ['block', 18, 0.79, 22, 3], ['hand', 16, 0.88, 30, 4], ['big', 9, 1.75, 38, 0], ['bot', 52, 0.26, 48, 1], ['grab', 10, 1.23, 54, 3], ['arrow', 52, 0.31, 62, 4]], meet: 'law' }
    ]
  }
];

// Twice a year the company runs an A/B test, and you pick the version that wins.
export const TESTS = {
  smallx: { name: 'Smaller X', text: 'The X is two pixels smaller. Captchas and fake buttons keep people 30% longer.' },
  blink: { name: 'Make it blink', text: 'Pop-ups and cookies annoy people 25% more.' },
  shoes: { name: 'Better shoes', text: 'The button runs 18% faster.' },
  nap: { name: 'Energy drink', text: 'The button gets his breath back almost twice as fast.' },
  grey: { name: 'Lighter grey', text: 'The button stays hidden 1.5 seconds longer.' },
  eight: { name: 'Eight-point text', text: 'The button can hide again 30% sooner.' },
  sure: { name: 'Are you sure?', text: 'The first click on the button each month doesn’t count.' },
  price: { name: 'Small price increase', text: 'Everyone who stays pays 25% more.' },
  annual: { name: 'Annual plan', text: 'A third more money at the end of every month.' },
  friend: { name: 'Refer a friend', text: 'When someone gives up, the people next to them lose patience too.' },
  double: { name: 'Don’t not cancel', text: 'Sometimes people get confused and walk the wrong way.' },
  ticked: { name: 'Pre-ticked box', text: 'Loading takes 35% longer.' },
  print: { name: 'Smaller print', text: 'Terms and conditions cover a quarter more ground and slow people down more.' },
  music: { name: 'Hold music', text: 'People who are stuck or frozen lose patience 40% faster.' },
  slack: { name: 'Nobody’s counting', text: 'Three more people can cancel before you’re fired.' },
  bulk: { name: 'Reuse the template', text: 'Updates cost 20% less.' },
  urgent: { name: 'Subject: URGENT', text: 'Puppies and offers are ready 25% sooner.' },
  trial: { name: 'Free trial', text: 'The first thing you build each month is half price.' }
};

export const NAMES = [
  ['sk8r_dave', 'Webmaster Tim', 'cool_linda', 'Noura99', 'guestbook_joe', 'Mr. Modem', 'xX_omar_Xx', 'dolphin_girl', 'SysAdmin', 'moonbeam77', 'faisal.home', 'Floppy Kevin', 'Guest_0413', 'the_real_bob', 'Marco2000', 'Yuki*', 'cyber_nan', 'Hans M.', 'pager_pete', 'Lola98'],
  ['tom_from_work', 'emo_panda', 'Fahad', 'xoxo_jess', 'BlogDad', 'ringtone_ray', 'Layla', 'n00b_slayer', 'Mei', 'poke_ahmed', 'Brittany', 'sk8r_dave', 'widget_mike', 'Sultan', 'Ana Paula', 'top8_tiffany', 'flip_fil', 'Olga', 'Khalid', 'mp3_guy'],
  ['Brad', 'Karen', 'Abdullah', 'Priya', 'Selfie Steve', 'Hana', 'Chloe', 'Saud', 'Loop Ben', 'Lucas', 'Reem', 'Kale Dave', 'Ingrid', 'Beard Tom', 'Mina', 'Diego', 'Turki', 'Sophie', 'Quinoa Jen', 'Bandar'],
  ['Zoe', 'Majed', 'Sourdough Sam', 'Aisha', 'Kai', 'Plant Mom', 'Yousef', 'On Mute Phil', 'Nina', 'Lama', 'Theo', 'Rayan', 'Podcast Pete', 'Imani', 'Jun', 'Sofia', 'Badr', 'Desk Tim', 'Freya', 'Hassan'],
  ['Agent 4412', 'Dana', 'prompt_paul', 'Sara', 'Human (real)', 'Ziyad', 'Leo', 'Jawaher', 'No-AI Nadia', 'Emre', 'Lina', 'Offline Olly', 'Mishari', 'Ava', 'Tomás', 'Ghada', 'Iris', 'Nawaf', 'Noah', 'Wei']
];

export const MUTTERS = ['where is it', 'it said free trial', 'hello??', 'I just want to leave', 'why is it moving', 'I saw it a second ago', 'is this a joke', 'there it is', 'get back here', 'not again', 'who designed this', 'I never signed up', 'it has LEGS?', 'come on', 'hey!', 'where did the X go', 'I’m calling my bank', 'who is Rick'];
export const GIVEUPS = ['I’ll do it tomorrow', 'fine.', 'it’s only $9.99', 'forget it', 'ok whatever', 'one more month', 'next month then', 'you win', 'I need a nap', 'never mind', 'I’ll ask my son', 'closing the tab'];
export const MADE_IT = ['FREE!', 'finally!', 'I did it!!', 'goodbye forever', 'yes yes yes', 'cancelled!'];
