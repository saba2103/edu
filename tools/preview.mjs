// Contact sheets for checking artwork. node tools/preview.mjs <npm dir> <out.png> <video id> [n]   or   draws
import { createRequire } from 'module'; import fs from 'fs';
const req = createRequire(process.argv[2] + '/x.js'); const { Resvg } = req('@resvg/resvg-js');
const font = { fontFiles: [500, 700, 800].map(w => `/tmp/baloo${w}.ttf`).concat([500, 700, 800].map(w => `/tmp/balooext${w}.ttf`)), loadSystemFonts: false, defaultFontFamily: 'Baloo 2' };
const strip = s => s.replace(/^<svg[^>]*>|<\/svg>$/g, '');
const uniq = (s, i) => s.replace(/id="g/g, `id="g${i}`).replace(/url\(#g/g, `url(#g${i}`);
let cells = [], cols = 4;
if (process.argv[4] === 'draws') {
  const { D } = await import('../app/js/draw.js'); const T = (await import('./drawtests.mjs')).default;
  cells = T.map(([n, p]) => `<rect width="1280" height="720" fill="#bfe9f7"/><g transform="translate(140 110)">${D[n](p, () => 99, 1)}</g>`);
} else {
  const { VIDEOS } = await import('../video/scripts.mjs'); const { timeline, frame } = await import('../video/engine.mjs');
  const v = VIDEOS[process.argv[4]], tl = timeline(v, l => Math.max(1.2, l.split(' ').length / 2.6)); const at = process.argv[5] || .8;
  cells = tl.scenes.map(s => strip(frame(tl, v, s.start + (s.len - .5) * at)));
}
const W = 480, H = 270, R = Math.ceil(cells.length / cols);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W * cols}" height="${H * R}">` + cells.map((c, i) => `<svg x="${i % cols * W}" y="${Math.floor(i / cols) * H}" width="${W - 6}" height="${H - 6}" viewBox="0 0 1280 720">${uniq(c, i)}</svg>`).join('') + '</svg>';
fs.writeFileSync(process.argv[3], new Resvg(svg, { font }).render().asPng());
