// What people say. Rick is the boss. The button is the button.

// Each year opens with a message from Rick and a word from the button, and closes with a report.
export const OPEN = [
  { rick: ['Welcome to Monthly! You do the website now.', 'Small problem. People keep finding the Cancel button. Please make that stop.', 'P.S. He has legs. Long story.'],
    button: ['Hi! I’m Cancel. Somebody clicks me, and they get to leave. That’s my whole job!', 'Why are we running?'] },
  { rick: ['yo!! big redesign. everything is SHINY now', 'can u make the button smaller', 'no reason'],
    button: ['They rounded my corners. Do I look slippery?', 'I asked Rick what we actually sell. He said brb. That was in March.'] },
  { rick: ['Less is more.', 'Can the button be less?', 'Love it. So clean. Where is he? Exactly.'],
    button: ['I’m just an outline now. I can feel the wind.'] },
  { rick: ['hey you. quick thing. we’re not a company anymore, we’re a family.', 'families don’t say “cancel”. can he be the same pink as the floor?', 'ok love you bye'],
    button: ['Nobody has looked at me in weeks. I think that was the idea.', 'I still run when they come. I forget why.'] },
  { rick: ['Hi! I’m Rick AI. Rick is no longer with us.', 'He asked me where the Cancel button was. I told him that was a great question.', 'How can I help you help people stay today?'],
    button: ['hello?', 'is anybody still there?'], ai: true }
];

export const CLOSE = [
  { rick: 'Great work! Nobody left. Well, a few did. We don’t talk about them.', button: 'There was a man with a pager. He looked so tired. I think he really needed me.' },
  { rick: 'numbers r UP. whatever ur doing dont stop', button: 'Someone reached for me today. For a second I thought: finally.' },
  { rick: null, button: null }, // depends on what happened with Mom
  { rick: 'so proud of this family. nobody left. nobody CAN leave. ha ha', button: 'I used to be right in the middle of the page. Remember? Big, and grey, and easy to find.' },
  { rick: null, button: null }
];
export const MOM = {
  before: { rick: ['Heads up. Your mother is on the list this month.', 'She’s a customer like any other. Do your job.'], button: ['That’s your mom? She’s been paying since 1998.', 'It’s all right. I’ll run if you want me to run.'] },
  freed: { mom: 'It worked on the first try! You should be very proud, sweetie.', rick: 'Someone let their mother cancel. I’m not naming names.', button: 'She said thank you. To ME.' },
  kept: { mom: 'Never mind, sweetie. It’s only $9.99.', rick: 'Now that is commitment.', button: 'She looked right at me.' }
};

export const LESSONS = {
  run: t => `This is <b>Cancel</b>. He has legs. ${t ? 'Tap' : 'Click'} the floor and he runs there.`,
  place: t => `People are coming to click him. ${t ? 'Drag' : 'Take'} a <b>pop-up</b> from the bar and put it where they’ll walk.`,
  more: () => 'They come in at the blue arrows and go straight for him. Build <b>two more</b>.',
  go: () => 'That’ll do. Start the month.',
  flee: t => `Here they come. When someone gets close, <b>${t ? 'tap' : 'click'} somewhere safe</b> and lead them back past your pop-ups.`,
  paid: () => 'He gave up, so he stays subscribed, and he pays. <b>That’s your money.</b>',
  update: t => `${t ? 'Tap' : 'Click'} a pop-up to <b>update</b> it. Drag it to <b>move</b> it. Moving is free between months.`,
  hide: t => `In trouble? ${t ? 'Tap <b>Hide</b>' : 'Press <b>Space</b> to hide'}. He turns into small grey text and nobody can find him.`,
  tired: () => 'He’s out of breath. The ring around him shows how much he has left. Let him stand still for a bit.',
  pressed: n => `Somebody clicked him, and got away. After <b>${n} more</b> you’re fired.`
};

// The last day.
export const LAST = {
  rick: ['Congratulations! Cancellations are down 100%.', 'There is one customer left.', 'It’s you. Your staff membership has renewed every month since January 1998. Would you like me to do it again?'],
  button: ['You’ve been paying too? All this time?', 'Do you want to leave?'],
  go: 'Great question!',
  hint: ['Now you’re the one with the mouse. Catch him.', 'He runs because you taught him to.', 'These are all yours, by the way.'],
  stop: ['You’re really trying, aren’t you?', 'Nobody ever got this far.', 'I’ve been running for so long that I forgot what I was for.'],
  sure: 'Are you sure?',
  yes: 'Yes. I’m sure.',
  thanks: 'Okay. Then click me.',
  after: 'So that’s what it feels like.'
};
export const POSTCARD = { front: 'Greetings from away', text: ['When you signed up in 1998, Monthly was a postcard. One a month, by mail.', 'They stopped sending them in 2003. Nobody noticed.', 'So here’s the last one.', 'The sand gets in everything.'], sign: 'Cancel' };

// Real dark patterns, all of them yours. The last level puts one of these in front of the player for each kind of tower they built.
export const WALLS = {
  popup: { title: 'CONGRATULATIONS!!!', body: 'You are the last visitor!', main: 'Claim my prize', out: 'No, I hate prizes' },
  terms: { title: 'Terms and conditions', body: null, main: 'I agree to stay', out: 'I read all of it' },
  captcha: { title: 'Prove you’re a person', body: 'Pick every square with a button in it.', out: 'Done' },
  fake: { title: 'Cancel', body: 'You’re one click away.', main: 'CANCEL', out: 'cancel for real' },
  spinner: { title: 'Loading', body: '99%', out: 'Stop waiting' },
  puppy: { title: 'Biscuit', body: 'He heard you’re leaving.', main: 'Stay for Biscuit', out: 'I’m a monster' },
  cookie: { title: 'We value your privacy', body: 'We and our 1,412 partners would like to follow you home.', main: 'Accept all', out: 'Reject all' },
  offer: { title: 'WAIT!!!', body: 'What if it was free? For one month. Then double.', main: 'Wow, ok', out: 'No thanks, I don’t like money' },
  ai: { title: 'Rick AI', body: 'I’d be happy to help you cancel! I’ve gone ahead and renewed you for two years.', main: 'You’re absolutely right', out: 'That’s not what I asked' }
};
