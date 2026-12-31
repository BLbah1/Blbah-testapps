// The whole screen. Not every browser can do it (an iPhone can't), and it may say no.
const D = document,
  R = D.documentElement;
export const canFull = () => !!(D.fullscreenEnabled || D.webkitFullscreenEnabled);
export const isFull = () => !!(D.fullscreenElement || D.webkitFullscreenElement);
// has to be called straight from a click or a key press. resolves to false if the browser refused
export async function setFull(on) {
  try {
    if (on) await (R.requestFullscreen ? R.requestFullscreen({ navigationUI: 'hide' }) : R.webkitRequestFullscreen());
    else await (D.exitFullscreen ? D.exitFullscreen() : D.webkitExitFullscreen());
    return true;
  } catch {
    return false;
  }
}
export const onFull = f => {
  for (const k of ['fullscreenchange', 'webkitfullscreenchange']) D.addEventListener(k, f);
};
