import { Game } from './game.js';
import './finale.js';
const oops = t => {
  const l = document.querySelector('#load');
  l.hidden = false;
  l.innerHTML = `<p style="max-width:26em;padding:1.5em;text-align:center;font-size:1.2em;line-height:1.4">${t}</p>`;
};
try {
  const G = (window.__G = new Game());
  G.boot().catch(e => {
    G.err = String((e && e.stack) || e);
    console.error(e);
    if (!G.ready) oops('Something didn’t load. Reload the page to try again.');
  });
} catch (e) {
  console.error(e);
  oops(
    /webgl/i.test(e.message)
      ? 'This game is drawn with WebGL 2, and this browser doesn’t have it switched on. It works in up to date Chrome, Edge, Firefox and Safari.'
      : 'Something went wrong while starting. Reload the page to try again.',
  );
}
