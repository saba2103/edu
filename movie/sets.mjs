// Painted places. Each set is a list of layers: [parallax depth, painter(c, W)]. World is 2560 wide, ground is around y = 560 to 720.
import { createCanvas, loadImage } from '@napi-rs/canvas';
import fs from 'fs'; import { shade } from './people.mjs';
import { ICONS } from '../app/js/icons.js'; import { iconKey } from '../app/js/art.js';
export const WW = 2560, PAD = 420, HH = 1100, TOP = 220; // layer canvases are bigger than the world so the camera can move
const TAU = 7, S = Math.sin;
export const rng = seed => () => (seed = (seed * 16807 + 11) % 2147483647) / 2147483647;

// ---------- pictures from the sprite set
// The full free set (npm i @iconify-json/fluent-emoji-flat) when it is there, else the ones the app uses.
const ALL = (() => { try { return JSON.parse(fs.readFileSync(process.env.ICON_SET || '/tmp/npm/node_modules/@iconify-json/fluent-emoji-flat/icons.json')).icons; } catch { return {}; } })();
const bodyOf = n => ICONS[iconKey(n)] || (ALL[n + '-medium'] || ALL[n])?.body;
export const hasPic = n => !!bodyOf(n);
const pics = {};
export async function loadIcons(names) { await Promise.all(names.map(async n => { const b = bodyOf(n); if (!b) throw new Error('no picture ' + n); pics[n] ||= await loadImage(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="384" height="384" viewBox="0 0 32 32">${b}</svg>`)); })); }
export const pic = (c, n, x, y, s, r = 0) => { if (!pics[n]) throw new Error('picture not loaded: ' + n); c.save(); c.translate(x, y); if (r) c.rotate(r); c.drawImage(pics[n], -s / 2, -s / 2, s, s); c.restore(); };

// ---------- brushes
const INK = 'rgba(66,28,36,.55)';
export const circle = (c, x, y, r, f) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = f; c.fill(); };
export const ell = (c, x, y, a, b, f) => { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, TAU); c.fillStyle = f; c.fill(); };
export const poly = (c, a, f, line = 0) => { c.beginPath(); c.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]); c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (line) { c.strokeStyle = INK; c.lineWidth = line; c.lineJoin = 'round'; c.stroke(); } };
export const rr = (c, x, y, w, h, r, f, line = 0) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (line) { c.strokeStyle = INK; c.lineWidth = line; c.stroke(); } };
export const line = (c, a, col, w) => { c.beginPath(); c.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]); c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(); };
export const vgrad = (c, y0, y1, ...st) => { const g = c.createLinearGradient(0, y0, 0, y1); st.forEach((s, i) => g.addColorStop(i / (st.length - 1), s)); return g; };
export const sky = (...st) => [0.04, c => { c.fillStyle = vgrad(c, -TOP, 620, ...st); c.fillRect(-PAD, -TOP, WW + PAD * 2, HH); }];
export const sunAt = (x, y, r = 60, col = '#ffd84a') => [0.05, c => { const g = c.createRadialGradient(x, y, r * .6, x, y, r * 6); g.addColorStop(0, 'rgba(255,240,180,.95)'); g.addColorStop(.2, 'rgba(255,232,150,.4)'); g.addColorStop(1, 'rgba(255,232,150,0)'); c.fillStyle = g; c.fillRect(x - r * 6, y - r * 6, r * 12, r * 12); circle(c, x, y, r, col); }];
export function ridge(c, y, amp, seed, fill, step = 90) { const R = rng(seed); c.beginPath(); c.moveTo(-PAD, HH); let py = y + (R() - .5) * amp; c.lineTo(-PAD, py); for (let x = -PAD; x < WW + PAD; x += step) { const ny = y + (R() - .5) * amp; c.quadraticCurveTo(x + step * .25, py, x + step / 2, (py + ny) / 2); c.quadraticCurveTo(x + step * .75, ny, x + step, ny); py = ny; } c.lineTo(WW + PAD, HH); c.closePath(); c.fillStyle = fill; c.fill(); }
export const hills = (d, y, amp, seed, a, b) => [d, c => ridge(c, y, amp, seed, vgrad(c, y - amp, y + 240, a, b), 260)];
export function tree(c, x, y, s, col = '#3d9c4b', seed = 1) {
  const R = rng(seed * 97 + 5); c.save(); c.translate(x, y); c.scale(s, s);
  ell(c, 6, 2, 60, 10, 'rgba(30,40,20,.22)');
  c.beginPath(); c.moveTo(-16, 4); c.quadraticCurveTo(-8, -60, -12, -120); c.lineTo(12, -120); c.quadraticCurveTo(8, -60, 20, 4); c.closePath(); c.fillStyle = '#7d5233'; c.fill(); line(c, [6, -6, 4, -100], '#694228', 5);
  line(c, [0, -90, -38, -140], '#7d5233', 12); line(c, [2, -96, 40, -146], '#7d5233', 11);
  const bl = [[-62, -150, 48], [58, -152, 50], [-30, -196, 56], [34, -200, 54], [0, -150, 62], [0, -238, 44]];
  for (const [a, b, r] of bl) circle(c, a, b + 7, r, shade(col, -.26)); for (const [a, b, r] of bl) circle(c, a, b, r - 3, col); for (const [a, b, r] of bl) circle(c, a - r * .22, b - r * .28, r * .62, shade(col, .13));
  for (let i = 0; i < 34; i++) { const [a, b, r] = bl[i % 6], g = R() * TAU, k = R() * r * .9; ell(c, a + Math.cos(g) * k, b + S(g) * k, 7, 3.6, i % 2 ? shade(col, .28) : shade(col, -.17)); }
  c.restore();
}
export function palm(c, x, y, s, bend = 26) { c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round'; for (let i = 0; i < 12; i++) { const k = i / 12, a = bend * k * k, y0 = -k * 230; rr(c, a - 9 + k * 2, y0 - 22, 18 - k * 5, 24, 5, i % 2 ? '#9c6b42' : '#8a5a36'); } c.translate(bend, -232); for (const [a, l] of [[-168, 105], [-140, 118], [-105, 100], [-62, 102], [-30, 118], [2, 108], [-85, 92]]) { c.save(); c.rotate(a * Math.PI / 180); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * .5, -34, l, 26); c.quadraticCurveTo(l * .5, -6, 0, 9); c.fillStyle = a % 2 ? '#3a9a4e' : '#2f8a45'; c.fill(); c.restore(); } for (const q of [-9, 4, 14]) circle(c, q, 8, 9, '#6b4a2a'); c.restore(); }
export function bush(c, x, y, s, col = '#4aa84f', flower) { c.save(); c.translate(x, y); c.scale(s, s); for (const [a, b, r] of [[-40, -14, 24], [40, -14, 25], [-14, -30, 30], [18, -28, 28]]) { circle(c, a, b, r, shade(col, -.2)); } for (const [a, b, r] of [[-40, -17, 22], [40, -17, 23], [-14, -34, 28], [18, -32, 26]]) { circle(c, a, b, r, col); circle(c, a - 6, b - 7, r * .5, shade(col, .14)); } if (flower) for (const [a, b] of [[-44, -20], [-18, -44], [8, -22], [30, -44], [46, -14]]) { for (let i = 0; i < 5; i++) circle(c, a + 5 * Math.cos(i * 1.256), b + 5 * S(i * 1.256), 4, flower); circle(c, a, b, 3, '#ffd84a'); } c.restore(); }
export function grass(c, x0, x1, y0, y1, n, seed, cols = ['#5fb04c', '#4c9c42', '#86c95c']) { const R = rng(seed); for (let i = 0; i < n; i++) { const x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0), h = 9 + R() * 12, k = cols[i % cols.length]; for (const d of [-7, 0, 7]) line(c, [x + d * .4, y, x + d, y - h + Math.abs(d)], k, 2.6); } }
export function hut(c, x, y, s, wall = '#e8b98a', door = '#7a4a2e', seed = 3) {
  const R = rng(seed); c.save(); c.translate(x, y); c.scale(s, s); ell(c, 10, 4, 170, 14, 'rgba(40,30,20,.25)');
  rr(c, -120, -130, 240, 134, 6, wall, 3); c.fillStyle = 'rgba(120,60,30,.18)'; c.fillRect(60, -128, 58, 130);
  rr(c, -120, -26, 240, 30, 4, '#c4552f'); for (let i = 0; i < 9; i++) { const X = -106 + i * 26; line(c, [X, -5, X + 7, -20, X + 14, -5], '#fff3dc', 2.6); }
  rr(c, -34, -96, 62, 100, 6, door, 3); line(c, [-3, -92, -3, 2], shade(door, -.3), 3); circle(c, 16, -46, 4, '#ffd15c'); rr(c, 56, -92, 42, 38, 4, '#5a3522', 3); line(c, [77, -92, 77, -54], wall, 4); line(c, [56, -73, 98, -73], wall, 4); rr(c, -98, -92, 42, 38, 4, '#5a3522', 3); line(c, [-77, -92, -77, -54], wall, 4);
  for (let i = 0; i < 7; i++) poly(c, [-24 + i * 8, -101, -20 + i * 8, -90, -16 + i * 8, -101], ['#ffb02e', '#ff6b4a', '#4fb84a'][i % 3]);
  poly(c, [-166, -118, -92, -226, 92, -226, 166, -118, 120, -110, -120, -110], '#c99448', 3); for (let i = 0; i < 95; i++) { const u = R(), v = R(), X = (u - .5) * 2 * (92 + 66 * v), Y = -222 + 100 * v; line(c, [X, Y, X + X * .06, Y + 17], ['#b27d36', '#dcab5e', '#a06d2c'][i % 3], 2.6); } line(c, [-92, -226, 92, -226], '#a06d2c', 9);
  c.restore();
}
export function house(c, x, y, s, col = '#ffd59a', roof = '#d9603b', w = 260) { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -w / 2, -210, w, 212, 4, col, 3); c.fillStyle = 'rgba(120,60,30,.13)'; c.fillRect(w / 2 - 50, -208, 48, 208); poly(c, [-w / 2 - 22, -206, -w / 2 + 28, -286, w / 2 - 28, -286, w / 2 + 22, -206], roof, 3); for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) { const k = (r + .5) / 4, X = (i - 5.5) / 6 * (w / 2 - 28 + 46 * k); c.beginPath(); c.arc(X, -286 + 80 * k, 10, 0, Math.PI); c.strokeStyle = shade(roof, -.2); c.lineWidth = 2.6; c.stroke(); } rr(c, -30, -118, 62, 120, 5, '#3f7a86', 3); circle(c, 20, -56, 4, '#ffd15c'); for (const X of [-w / 2 + 26, w / 2 - 78]) { rr(c, X, -150, 52, 56, 4, '#bfe9f5', 4); line(c, [X + 26, -150, X + 26, -94], '#fff', 4); line(c, [X, -122, X + 52, -122], '#fff', 4); rr(c, X - 5, -94, 62, 9, 3, shade(roof, .1)); } c.restore(); }
export function cloud(c, x, y, s, a = .95) { c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); for (const [f, d] of [['#d9ecf7', 7], ['#ffffff', 0]]) { c.fillStyle = f; c.beginPath(); for (const [X, Y, r] of [[-60, 0, 28], [-28, -22, 38], [18, -30, 46], [60, -8, 34], [92, 4, 22]]) { c.moveTo(X + r, Y + d); c.arc(X, Y + d, r, 0, TAU); } c.rect(-60, d - 4, 152, 30); c.fill(); } c.restore(); }
export function rope(c, x0, y0, x1, y1, sag = 50, n = 16, cols = ['#ff6b4a', '#ffc928', '#12a5a0', '#ff8fb1', '#7a4fc9']) { const at = k => [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k + sag * 4 * k * (1 - k)]; c.beginPath(); c.moveTo(x0, y0); for (let i = 1; i <= 24; i++) c.lineTo(...at(i / 24)); c.strokeStyle = '#8a5a3c'; c.lineWidth = 3; c.stroke(); for (let i = 0; i < n; i++) { const [a, b] = at((i + .2) / n), [d, e] = at((i + .8) / n); poly(c, [a, b, d, e, (a + d) / 2, (b + e) / 2 + 34], cols[i % cols.length], 1.6); } }
export const ground = (y, a, b, seed = 5, dots = 0) => c => { c.fillStyle = vgrad(c, y, 860, a, b); c.fillRect(-PAD, y, WW + PAD * 2, HH); if (dots) { const R = rng(seed); for (let i = 0; i < 260; i++) ell(c, -PAD + R() * (WW + PAD * 2), y + 10 + R() * 300, 5 + R() * 16, 2 + R() * 4, i % 2 ? shade(a, -.09) : shade(a, .1)); } };
export const fence = (c, y, x0, x1, col = '#a87447') => { for (const dy of [-46, -22]) line(c, [x0, y + dy, x1, y + dy + 3], shade(col, .08), 8); for (let x = x0; x <= x1; x += 74) { rr(c, x - 6, y - 64, 13, 68, 5, col, 2); } };

// ---------- the places
export const SETS = {
  field: { sky: '#8fd4f7', gy: 560, layers: () => [sky('#5fb9ee', '#a9e0fa', '#f4fbf2'), sunAt(2010, 60), hills(.14, 400, 130, 3, '#a7d3c3', '#c4e6c9'), hills(.24, 450, 70, 9, '#8fcf86', '#b6e08f'),
    [.42, c => { ridge(c, 505, 26, 21, '#7cc266', 200); for (let i = 0; i < 17; i++) tree(c, -340 + i * 205 + (i * 67) % 60, 520 + (i * 31) % 16, .62 + (i % 3) * .1, ['#56a95a', '#63b765', '#479b56'][i % 3], i); hut(c, 520, 530, .62); hut(c, 1880, 532, .58, '#f0cfa0', '#3f7a86', 8); }],
    [.72, c => { ground(545, '#86c65a', '#6cb04b')(c); tree(c, 90, 566, 1.35, '#3f9c4d', 41); tree(c, 2470, 566, 1.4, '#3f9c4d', 44); fence(c, 566, -420, 2980); for (let i = 0; i < 12; i++) bush(c, -200 + i * 260, 572, .7 + (i % 3) * .14, '#4aa84f', [null, '#ff8fb1', '#fff'][i % 3]); rope(c, 130, 330, 1240, 300, 80, 24); rope(c, 1240, 300, 2430, 330, 80, 26); for (const x of [130, 1240, 2430]) rr(c, x - 6, 296, 12, 280, 4, '#8a5a3c'); grass(c, -PAD, WW + PAD, 560, 584, 220, 4); }],
    [1, c => { ground(578, '#e6bd84', '#cf9c5e', 7, 1)(c); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 7; c.beginPath(); c.ellipse(1280, 690, 900, 92, 0, 0, TAU); c.stroke(); c.lineWidth = 5; c.beginPath(); c.ellipse(1280, 672, 92, 17, 0, 0, TAU); c.stroke(); grass(c, -PAD, WW + PAD, 580, 592, 260, 14); }]],
    front: c => { grass(c, -PAD, WW + PAD, 868, 900, 200, 77, ['#3f8f3d', '#57a84a', '#2f7a35']); } },
  lane: { gy: 560, layers: () => [sky('#69c1ee', '#b5e6f7', '#fff4dd'), sunAt(560, 70, 56), hills(.14, 390, 140, 13, '#9ccfd0', '#c8e8d2'), hills(.26, 455, 60, 5, '#93d083', '#b9e28f'),
    [.5, c => { ridge(c, 512, 20, 8, '#84c86a', 220); for (let i = 0; i < 9; i++) tree(c, -300 + i * 390, 528, .8, ['#56a95a', '#63b765'][i % 2], i + 20); }],
    [.86, c => { ground(552, '#8dcb60', '#77b952')(c); hut(c, 330, 566, 1.12); house(c, 860, 566, 1.05, '#ffd9a0', '#cf5a38'); hut(c, 1420, 566, 1.05, '#f3d3a8', '#3f7a86', 9); house(c, 1960, 566, 1.05, '#bfe3d6', '#b8583f'); palm(c, 1160, 566, 1.35); palm(c, 2270, 566, 1.3, -24); for (const [x, f] of [[90, '#ff8fb1'], [600, '#fff'], [1690, '#ffb02e'], [2420, '#ff8fb1']]) bush(c, x, 574, .95, '#4aa84f', f); }],
    [1, c => { ground(574, '#e9c794', '#d3a468', 3, 1)(c); grass(c, -PAD, WW + PAD, 574, 588, 300, 6); }]],
    front: c => { bush(c, 60, 910, 1.6, '#3f8f3d', '#ff8fb1'); bush(c, 2300, 915, 1.7, '#3f8f3d', '#ffb02e'); } },
};

const cache = {};
/** Layers of a set as ready-made pictures. */
export function layersOf(name) {
  return cache[name] ||= (() => { const s = SETS[name]; if (!s) throw new Error('no set ' + name); const mk = f => { const cv = createCanvas(WW + PAD * 2, HH), c = cv.getContext('2d'); c.translate(PAD, TOP); f(c); return cv; };
    // neighbours at the same depth share one picture
    const out = []; for (const [d, f] of s.layers()) { const q = out.at(-1); if (q && Math.abs(q.d - d) < .011) q.fs.push(f); else out.push({ d, fs: [f] }); }
    return { back: out.map(o => ({ d: o.d, cv: mk(c => o.fs.forEach(f => f(c))) })), front: s.front && mk(s.front) }; })();
}
