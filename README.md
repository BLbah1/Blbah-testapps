# testapps.games.blbah.com

Static site: a menu page (`index.html`, Arabic, right-to-left) and 11 browser games under `games/`.
No build step and no server code. Serve this folder as plain static files.

- `index.html` — the menu. First screen shows the four main games; the rest are listed below.
- `assets/` — fonts used by the menu.
- `games/<name>/index.html` — each game, self-contained. They use relative paths and ES modules,
  so they need to be served over http(s), not opened as `file://`.

Files are large (about 50 MB, May Contain Cat alone is about 32 MB), so enable gzip/brotli for
`.js`/`.css`/`.html` and long cache headers for fonts, images and audio if the server setup allows.
