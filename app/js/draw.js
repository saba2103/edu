// Explaining pictures. Each one draws into a 1000 by 470 area.
// p = settings, A(n) = seconds since narration line n began (99 when shown as a still), t = seconds.
import { C, HUES, esc, sprite } from './art.js';

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - ((-2 * x + 2) ** 3) / 2; };
export const back = x => { x = clamp(x); const c = 1.7; return x === 0 ? 0 : 1 + (c + 1) * ((x - 1) ** 3) + c * ((x - 1) ** 2); };
const pop = (A, at, d = .5) => back(A(at) / d);
const lerp = (a, b, k) => a + (b - a) * k;

export const text = (s, x, y, size = 34, fill = C.ink, o = {}) =>
  `<text x="${x}" y="${y}" font-family="Baloo 2, Nunito, sans-serif" font-weight="${o.w || 700}" font-size="${size}" fill="${fill}" text-anchor="${o.a || 'middle'}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 8}" stroke-linejoin="round" paint-order="stroke"` : ''}>${esc(s)}</text>`;
export const width = (s, size) => [...String(s)].reduce((w, c) => w + (/[ilj.,:;'!|]/.test(c) ? .3 : /[mwMW]/.test(c) ? .86 : /[A-Z0-9]/.test(c) ? .62 : c === ' ' ? .27 : .53), 0) * size;
export function wrap(s, size, max) {
  const out = ['']; for (const w of String(s).split(' ')) { const l = out[out.length - 1]; const n = l ? l + ' ' + w : w; if (width(n, size) > max && l) out.push(w); else out[out.length - 1] = n; } return out;
}
export const chip = (s, x, y, size = 30, bg = '#fff', fg = C.ink, k = 1) => {
  const w = width(s, size) + size * 1.1, h = size * 1.55;
  return `<g transform="translate(${x} ${y}) scale(${k})"><rect x="${-w / 2}" y="${-h / 2 + 5}" width="${w}" height="${h}" rx="${h / 2}" fill="${C.ink}" opacity=".18"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${bg}"/>${text(s, 0, size * .34, size, fg)}</g>`;
};
const at = (x, y, k, g) => (k <= 0 ? '' : `<g transform="translate(${x} ${y}) scale(${k})">${g}</g>`);
const board = (x, y, w, h, fill = '#fffaf0') => `<rect x="${x}" y="${y + 8}" width="${w}" height="${h}" rx="28" fill="${C.ink}" opacity=".16"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="28" fill="${fill}"/>`;
const line = (x1, y1, x2, y2, c = C.ink, w = 6, d = '') => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const poly = (pts, fill, s = C.ink, w = 6) => `<path d="M${pts.map(p => p.map(v => +v.toFixed(1)).join(' ')).join('L')}Z" fill="${fill}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`;
const ngon = (n, r, a0 = -90) => Array.from({ length: n }, (_, i) => [r * Math.cos((a0 + i * 360 / n) * Math.PI / 180), r * Math.sin((a0 + i * 360 / n) * Math.PI / 180)]);
const arrow = (x1, y1, x2, y2, c = C.coral, w = 8) => { const a = Math.atan2(y2 - y1, x2 - x1), h = w * 2.6; return line(x1, y1, x2 - h * .6 * Math.cos(a), y2 - h * .6 * Math.sin(a), c, w) + `<path d="M${x2} ${y2}L${x2 - h * Math.cos(a - .5)} ${y2 - h * Math.sin(a - .5)}L${x2 - h * Math.cos(a + .5)} ${y2 - h * Math.sin(a + .5)}Z" fill="${c}"/>`; };

const WING = 'M0-60C-20-150-160-170-170-90c-6 50 60 80 110 84-60 0-120 40-92 100 30 56 120 30 152-60z';
const half = (fill, dot) => `<path d="${WING}" fill="${fill}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><circle cx="-104" cy="-82" r="24" fill="${dot}"/><circle cx="-88" cy="66" r="18" fill="${dot}"/>`;
const SH = {
  square: { pts: [[-95, -95], [95, -95], [95, 95], [-95, 95]], ax: [90, 0, 45, -45] },
  rectangle: { pts: [[-130, -75], [130, -75], [130, 75], [-130, 75]], ax: [90, 0] },
  triangle: { pts: ngon(3, 125), ax: [90, 30, -30] },
  kite: { pts: [[0, -130], [80, -45], [0, 130], [-80, -45]], ax: [90] },
  rhombus: { pts: [[0, -125], [85, 0], [0, 125], [-85, 0]], ax: [90, 0] },
  arrowhead: { pts: [[0, -115], [100, 100], [0, 45], [-100, 100]], ax: [90] },
  pentagon: { pts: ngon(5, 120), ax: [90, 18, -18, 54, -54] },
  hexagon: { pts: ngon(6, 120), ax: [90, 30, -30, 0, 60, -60] },
  parallelogram: { pts: [[-80, -75], [150, -75], [80, 75], [-150, 75]], ax: [] },
  trapezium: { pts: [[-75, -80], [75, -80], [130, 80], [-130, 80]], ax: [90] },
};
export const SHAPES = SH;

const SOLID = {
  cube: c => poly([[-80, -40], [40, -40], [40, 80], [-80, 80]], c) + poly([[-80, -40], [-35, -85], [85, -85], [40, -40]], '#fff6') + poly([[40, -40], [85, -85], [85, 35], [40, 80]], '#0002'),
  cuboid: c => poly([[-115, -20], [65, -20], [65, 70], [-115, 70]], c) + poly([[-115, -20], [-70, -65], [110, -65], [65, -20]], '#fff6') + poly([[65, -20], [110, -65], [110, 25], [65, 70]], '#0002'),
  cylinder: c => `<path d="M-65-60v130a65 22 0 0 0 130 0v-130" fill="${c}" stroke="${C.ink}" stroke-width="6"/><ellipse cy="-60" rx="65" ry="22" fill="#fff8" stroke="${C.ink}" stroke-width="6"/>`,
  cone: c => `<path d="M0-100L-80 65a80 24 0 0 0 160 0z" fill="${c}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><path d="M-80 65a80 24 0 0 1 160 0" fill="none" stroke="${C.ink}" stroke-width="4" stroke-dasharray="8 8"/>`,
  sphere: c => `<circle r="85" fill="${c}" stroke="${C.ink}" stroke-width="6"/><ellipse cx="-28" cy="-34" rx="24" ry="16" fill="#fff" opacity=".6"/>`,
  pyramid: c => poly([[0, -95], [-90, 45], [20, 80]], c) + poly([[0, -95], [20, 80], [95, 25]], '#0002'),
  prism: c => poly([[-100, 65], [-50, -45], [0, 65]], c) + poly([[-50, -45], [55, -80], [105, 30], [0, 65]], '#fff6'),
};
const map = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

export const D = {
  // Two wings folding shut over a mirror line
  fold(p, A, t) {
    const k = A(p.at ?? 1) < 0 ? 1 : A(p.at ?? 1) > 90 ? 1 : Math.cos(Math.min(A(p.at ?? 1) * .9, Math.PI * 2));
    const L = pop(A, p.line ?? 0, .6);
    return `<g transform="translate(500 235) scale(1.25)"><g transform="scale(${Math.max(-1, k)} 1)"><g transform="scale(-1 1)">${half('#ffb52e', C.teal)}</g></g>${half('#ff8a3d', C.teal)}<path d="M0-90q-26-50-46-54M0-90q26-50 46-54" stroke="${C.ink}" stroke-width="6" fill="none"/><rect x="-13" y="-96" width="26" height="190" rx="13" fill="${C.ink}"/></g>${L > 0 ? line(500, 10, 500, 10 + 450 * clamp(L), C.coral, 7, '18 14') + (p.label === 0 ? '' : chip('line of symmetry', 760, 60, 32, C.coral, '#fff', clamp(L))) : ''}`;
  },
  // Shapes with their mirror lines. p.s = ['square', ...]
  symlines(p, A) {
    const n = p.s.length, w = 1000 / n, s = Math.min(1, w / 330) * 1.05;
    return p.s.map((k, i) => {
      const S = SH[k], a0 = p.at?.[i] ?? i + 1;
      const ax = S.ax.map((a, j) => { const g = clamp((A(a0) - .4 - j * .45) / .5), r = 165 * g, c = Math.cos(a * Math.PI / 180), q = Math.sin(a * Math.PI / 180); return g ? line(-r * c, -r * q, r * c, r * q, C.coral, 6, '14 11') : ''; }).join('');
      return at(w * i + w / 2, 200, pop(A, Math.min(a0, i + .5)) * s, poly(S.pts, HUES[(i + 2) % 8]) + ax) + (A(a0) > .4 + S.ax.length * .45 ? chip(S.ax.length === 1 ? '1 line' : S.ax.length + ' lines', w * i + w / 2, 420, 32) : '') ;
    }).join('');
  },
  // Number or letters reflected in a mirror
  mirrorword(p, A) {
    const k = clamp(A(p.at ?? 1) / .7), W = /^[\d]+$/.test(p.w) ? p.w.replace(/1/g, 'I') : p.w; // a plain stroke for 1, as in the textbook
    if (p.below) return board(230, 20, 540, 430) + text(W, 500, 190, 150, C.blue) + line(270, 235, 730, 235, C.coral, 8) + `<g transform="translate(0 470) scale(1 -1)" opacity="${k}">${text(W, 500, 190, 150, C.teal)}</g>` + chip('mirror', 860, 235, 28, C.coral, '#fff');
    return board(60, 80, 880, 280) + text(W, 280, 265, p.size || 130, C.blue) + `<rect x="492" y="60" width="16" height="330" rx="8" fill="${C.coral}"/>` + `<g transform="translate(1000 0) scale(-1 1)" opacity="${k}">${text(W, 280, 265, p.size || 130, C.teal)}</g>` + chip('mirror', 500, 420, 28, C.coral, '#fff');
  },
  // Solids. p.s = [[name, label, at]]
  solids(p, A) {
    const n = p.s.length, w = 1000 / n, s = Math.min(1.35, w / 230);
    return p.s.map(([k, l, a = p.s.indexOf(p.s[0])], i) => at(w * i + w / 2, 190, pop(A, p.s[i][2] ?? i) * s, SOLID[k](HUES[i % 8])) + at(w * i + w / 2, 390, pop(A, (p.s[i][2] ?? i) + .15), chip(l || k, 0, 0, Math.min(32, w / 7)))).join('');
  },
  // A box opening into its net
  net(p, A) {
    const k = ease((A(p.at ?? 1) - .3) / 2.2), s = 92, c = HUES;
    const f = (x, y, i, sx = 1, sy = 1, ox = 0, oy = 0) => `<g transform="translate(${x + ox} ${y + oy}) scale(${sx} ${sy}) translate(${-ox} ${-oy})"><rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" fill="${c[i]}" stroke="${C.ink}" stroke-width="5"/></g>`;
    return at(230, 220, 1.3, SOLID.cube(C.sun)) + arrow(400, 230, 400 + 90 * clamp(A(p.at ?? 1) + .01), 230) + `<g transform="translate(690 190)">` +
      f(-s * k, 0, 1, k, 1, s / 2) + f(s * k, 0, 3, k, 1, -s / 2) + f(0, -s * k, 0, 1, k, 0, s / 2) + f(0, s * k, 4, 1, k, 0, -s / 2) + (k > .6 ? f(0, s * (1 + (k - .6) / .4), 6, 1, (k - .6) / .4, 0, -s / 2) : '') + f(0, 0, 2) + '</g>' + (k > .95 ? chip('net of a box: 6 faces', 230, 420, 30) : '');
  },
  // Angles: p.s = [[deg, label, at]]
  angles(p, A) {
    const n = p.s.length, w = 1000 / n;
    return p.s.map(([d, l, a], i) => {
      const k = ease(A(a ?? i) / 1), x = w * i + w / 2 - 60, y = 290, r = Math.min(190, w * .55), g = d * k * Math.PI / 180;
      if (A(a ?? i) < 0) return '';
      const X = x + r * Math.cos(g), Y = y - r * Math.sin(g), q = 56;
      const mark = d === 90 && k > .95 ? `<path d="M${x + 44} ${y}v-44h-44" fill="none" stroke="${C.coral}" stroke-width="7"/>` : `<path d="M${x + q} ${y}A${q} ${q} 0 0 0 ${x + q * Math.cos(g)} ${y - q * Math.sin(g)}" fill="none" stroke="${C.coral}" stroke-width="7"/>`;
      return line(x, y, x + r, y, C.blue, 14) + line(x, y, X, Y, C.teal, 14) + mark + `<circle cx="${x}" cy="${y}" r="13" fill="${C.ink}"/>` + chip(l, x + 60, 380, 32);
    }).join('');
  },
  // Circle with radius then diameter
  circle(p, A) {
    const r = 175, a = A(1), b = A(2);
    return `<circle cx="500" cy="225" r="${r}" fill="#ffd76b" stroke="${C.ink}" stroke-width="7"/>` + (a > 0 ? line(500, 225, 500 + r * ease(a), 225, C.coral, 10) + chip('radius', 820, 190, 32, C.coral, '#fff', pop(A, 1)) : '') + (b > 0 ? line(500 - r * ease(b) * .72, 225 + r * ease(b) * .69, 500 + r * ease(b) * .72, 225 - r * ease(b) * .69, C.blue, 10) + chip('diameter = 2 radii', 200, 90, 32, C.blue, '#fff', pop(A, 2)) : '') + `<circle cx="500" cy="225" r="12" fill="${C.ink}"/>` + chip('centre', 500, 440, 28);
  },
  // One thing from the front, the side and the top
  views(p, A) {
    const it = { table: ['<path d="M-110-40h220v24h-220zM-95-16h20v110h-20zM75-16h20v110h-20z" fill="#b8733f"/>', '<rect x="-110" y="-75" width="220" height="150" rx="10" fill="#d08a50"/>'], hut: ['<path d="M-120-10L0-110 120-10z" fill="#c9843f"/><path d="M-85-10h170v110h-170z" fill="#ffd79a"/><path d="M-24 30h48v70h-48z" fill="#8a5a3c"/>', '<circle r="105" fill="#c9843f"/><circle r="12" fill="#8a5a3c"/>' + map(12, i => `<path transform="rotate(${i * 30})" d="M0-14V-100" stroke="#a96a2c" stroke-width="5"/>`)], tree: ['<path d="M-14 100h28l-8-110h-12z" fill="#8a5a3c"/><circle cy="-40" r="66" fill="#3fa957"/><circle cx="-52" cy="-14" r="42" fill="#3fa957"/><circle cx="52" cy="-14" r="42" fill="#3fa957"/>', '<circle r="80" fill="#3fa957"/><circle cx="-50" cy="-40" r="44" fill="#4fbb66"/><circle cx="50" cy="-30" r="44" fill="#4fbb66"/><circle cx="6" cy="52" r="48" fill="#4fbb66"/>'], glass: ['<path d="M-60-90h120l-18 180h-84z" fill="#bfeaf7" stroke="#3b9cc0" stroke-width="7"/>', '<circle r="78" fill="#bfeaf7" stroke="#3b9cc0" stroke-width="9"/><circle r="56" fill="#e8f9ff" stroke="#3b9cc0" stroke-width="5"/>'] }[p.o];
    return [[270, 'front view', 0, p.a?.[0] ?? 0], [730, 'top view', 1, p.a?.[1] ?? 1]].map(([x, l, k, a]) => at(x, 215, pop(A, a), board(-190, -170, 380, 330).replace('fill="#fffaf0"', `fill="${k ? '#fff1c9' : '#e4f6ff'}"`) + it[k]) + at(x, 425, pop(A, a), chip(l, 0, 0, 32))).join('');
  },
  // Rows and columns grid. p.items = [[row, col, sprite, at]]
  grid(p, A) {
    const n = p.n || 3, s = 380 / n, x0 = 330, y0 = 20; let g = board(x0 - 14, y0 - 14, 408, 408);
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) g += `<rect x="${x0 + c * s + 4}" y="${y0 + r * s + 4}" width="${s - 8}" height="${s - 8}" rx="14" fill="${(r + c) % 2 ? '#d9f1ff' : '#ffeec2'}"/>`;
    for (let i = 1; i <= n; i++) g += text('Row ' + i, x0 - 24, y0 + (n - i + .5) * s + 10, 26, C.coral, { a: 'end' }) + text('Column ' + i, x0 + (i - .5) * s, y0 + 428, 24, C.blue);
    return g + p.items.map(([r, c, k, a]) => at(x0 + (c - .5) * s, y0 + (n - r + .5) * s, pop(A, a), sprite(k, 0, 0, s * .72))).join('');
  },
  // Things paired up to show odd and even. p.n = [7, 8]
  pairs(p, A) {
    return p.n.map((n, i) => {
      const x = i * 500 + 250, a = p.at?.[i] ?? i;
      if (A(a) < 0) return '';
      return board(x - 225, 10, 450, 350, i ? '#e4f6ff' : '#fff1c9') + map(n, j => { const lone = n % 2 && j === n - 1, c = Math.floor(j / 2); return at(x - 170 + c * 78 + (lone ? 0 : 0), j % 2 ? 230 : 130, back((A(a) - j * .14) / .4), `<circle r="32" fill="${lone ? C.coral : C.teal}" stroke="${C.ink}" stroke-width="5"/>`); }) + text(n, x, 325, 48, C.ink) + chip(n % 2 ? 'odd: one is left alone' : 'even: all in pairs', x, 415, 30, n % 2 ? C.coral : C.teal, '#fff', pop(A, a + .5));
    }).join('');
  },
  // Place value columns. p.n = 1326
  place(p, A) {
    const d = String(p.n).padStart(4, '0').split('').map(Number), nm = ['Thousands', 'Hundreds', 'Tens', 'Ones'], col = [C.coral, C.blue, C.leaf, C.sun];
    return d.map((v, i) => {
      const x = i * 250 + 125, a = p.at?.[i] ?? 1 + i * .5;
      return board(x - 116, 0, 232, 360, '#fffaf0') + `<path d="M${x - 116} 60V28a28 28 0 0 1 28-28h176a28 28 0 0 1 28 28v32z" fill="${col[i]}"/>` + text(nm[i], x, 42, 30, i === 3 ? C.ink : '#fff') + map(v, j => at(x - 66 + (j % 3) * 66, 112 + Math.floor(j / 3) * 78, back((A(a) - j * .12) / .35), `<circle r="30" fill="${col[i]}" stroke="${C.ink}" stroke-width="4"/>` + text([1000, 100, 10, 1][i], 0, 8, i === 0 ? 20 : 24, i === 3 ? C.ink : '#fff'))) + at(x, 418, pop(A, a), chip(v, 0, 0, 44));
    }).join('');
  },
  // Number line. p = {a, b, step, marks: [[value, label, at]], jumps: [[from, size, times, color, sprite, at]]}
  numline(p, A) {
    const X = v => 40 + (v - p.a) / (p.b - p.a) * 920, y = p.y || 330; let g = board(0, 60, 1000, 390) + line(30, y, 970, y, C.ink, 8);
    for (let v = p.a; v <= p.b; v += p.step) g += line(X(v), y - 14, X(v), y + 14, C.ink, 5) + ((p.lab || 1) && ((v - p.a) / p.step) % (p.lab || 1) === 0 ? text(v, X(v), y + 52, p.fs || 26) : '');
    for (const [from, s, n, c, sp, a] of p.jumps || []) {
      const T = A(a); if (T < 0) continue; const each = p.each || .55, k = Math.min(n, T / each), up = Math.min(150, Math.max(46, (X(s) - X(0)) * .75));
      for (let i = 0; i < Math.ceil(k); i++) { const f = clamp(k - i), x1 = X(from + i * s), x2 = X(from + (i + 1) * s); if (f >= 1) g += `<path d="M${x1} ${y - 8}Q${(x1 + x2) / 2} ${y - up * 1.7} ${x2} ${y - 8}" fill="none" stroke="${c}" stroke-width="7"/>` + `<circle cx="${x2}" cy="${y}" r="11" fill="${c}"/>`; }
      const w = Math.floor(k), f = clamp(k - w), px = X(from + (w + f) * s); g += sprite(sp, px, y - 36 - 4 * up * .85 * f * (1 - f), 74);
    }
    for (const [v, l, a] of p.marks || []) g += at(X(v), y - 46, pop(A, a), arrow(0, -30, 0, 34, C.coral, 8) + chip(l, 0, -62, 30, C.coral, '#fff'));
    return g;
  },
  // Pies: p.s = [[parts, shaded, label, at]]
  pie(p, A) {
    const n = p.s.length, w = 1000 / n, r = Math.min(150, w * .4);
    return p.s.map(([q, h, l, a], i) => {
      const x = w * i + w / 2, T = A(a ?? i); let g = `<circle r="${r}" fill="#fff3cf"/>`;
      for (let j = 0; j < q; j++) { const a0 = j / q * 2 * Math.PI - Math.PI / 2, a1 = (j + 1) / q * 2 * Math.PI - Math.PI / 2, on = j < h && T > .5 + j * .3; g += q === 1 ? '' : `<path d="M0 0L${r * Math.cos(a0)} ${r * Math.sin(a0)}A${r} ${r} 0 ${q < 2 ? 1 : 0} 1 ${r * Math.cos(a1)} ${r * Math.sin(a1)}Z" fill="${on ? C.coral : '#ffe2a0'}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>`; }
      return at(x, 190, pop(A, a ?? i), g) + at(x, 410, pop(A, (a ?? i) + .2), chip(l, 0, 0, 36));
    }).join('');
  },
  // Fraction strips. p.s = [[parts, shaded, at]]
  strips(p, A) {
    const h = Math.min(86, 420 / p.s.length);
    return p.s.map(([q, s, a], i) => { const k = ease(A(a ?? i) / .6), w = 820 / q; return k <= 0 ? '' : `<g opacity="${k}">` + map(q, j => `<rect x="${90 + j * w}" y="${20 + i * h}" width="${w}" height="${h - 12}" rx="8" fill="${j < s ? HUES[i % 8] : '#fff6df'}" stroke="${C.ink}" stroke-width="4"/>` + (w > 60 ? text(q === 1 ? '1' : `1/${q}`, 90 + j * w + w / 2, 20 + i * h + h * .55, Math.min(30, w * .4), j < s && ![2].includes(i % 8) ? '#fff' : C.ink) : '')) + '</g>'; }).join('');
  },
  // Ruler measuring something. p = {len, sprite}
  ruler(p, A) {
    const L = p.len, k = ease(A(p.at ?? 1) / 1.2), s = 80, x0 = 90; let g = `<rect x="${x0 - 30}" y="250" width="${s * 10 + 60}" height="120" rx="14" fill="#ffd76b" stroke="${C.ink}" stroke-width="5"/>`;
    for (let i = 0; i <= 10; i++) { g += line(x0 + i * s, 250, x0 + i * s, 290, C.ink, 5) + text(i, x0 + i * s, 330, 28); if (i < 10) for (let j = 1; j < 10; j++) g += line(x0 + i * s + j * 8, 250, x0 + i * s + j * 8, 250 + (j === 5 ? 28 : 18), C.ink, 2); }
    g += `<rect x="${x0}" y="165" width="${L * s - 40}" height="50" rx="8" fill="${C.coral}"/><path d="M${x0 + L * s - 42} 165L${x0 + L * s} 190L${x0 + L * s - 42} 215z" fill="#f7d7a8" stroke="${C.ink}" stroke-width="3"/>`;
    return g + (k > 0 ? arrow(x0, 120, x0 + L * s * k, 120, C.blue, 8) + (k > .95 ? chip(L + ' cm', x0 + L * s / 2, 80, 34, C.blue, '#fff') : '') : '') + (p.note ? at(500, 430, pop(A, 2), chip(p.note, 0, 0, 32)) : '');
  },
  // Walk around a rectangle to find its perimeter
  perimeter(p, A) {
    const [w, h] = p.wh, s = p.scale || 70, x0 = 500 - w * s / 2, y0 = 210 - h * s / 2, P = 2 * (w + h), k = clamp((A(p.at ?? 1)) / 4) * P; let g = `<rect x="${x0}" y="${y0}" width="${w * s}" height="${h * s}" fill="#a6dd7b"/>`;
    for (let i = 0; i <= w; i++) for (let j = 0; j <= h; j++) g += `<circle cx="${x0 + i * s}" cy="${y0 + j * s}" r="5" fill="${C.ink}" opacity=".5"/>`;
    const pt = d => d <= w ? [d, 0] : d <= w + h ? [w, d - w] : d <= 2 * w + h ? [2 * w + h - d, h] : [0, P - d]; const pts = [0, w, w + h, 2 * w + h, P].filter(q => q < k).concat(k).map(pt).map(([a, b]) => `${x0 + a * s} ${y0 + b * s}`);
    if (k > 0) g += `<path d="M${pts.join('L')}" fill="none" stroke="${C.coral}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>`; const [a, b] = pt(k);
    return g + sprite('ant', x0 + a * s, y0 + b * s - 16, 60) + text(w + ' ' + (p.u || 'cm'), 500, y0 - 30, 34) + text(h + ' ' + (p.u || 'cm'), x0 + w * s + 60, 220, 34) + chip(k >= P ? `${w} + ${h} + ${w} + ${h} = ${P} ${p.u || 'cm'}` : `${Math.floor(k)} ${p.u || 'cm'}`, 500, 425, 38, C.coral, '#fff');
  },
  // Column sum worked out one place at a time. p = {a, b, op}
  column(p, A) {
    const n = Math.max(String(p.a).length, String(p.b).length, String(p.op === '-' ? 0 : p.a + p.b).length), pad = v => String(v).padStart(n).split(''), R = p.op === '-' ? p.a - p.b : p.a + p.b, a = pad(p.a), b = pad(p.b), r = pad(R), w = 118, x0 = 500 - (n - 1) * w / 2 + 40;
    const H = ['Th', 'H', 'T', 'O'].slice(4 - n); let g = board(x0 - 170, 0, n * w + 170, 460), c = 0; const ca = [];
    if (p.op === '-') { const d = a.map(q => +q || 0), o = d.slice(); for (let i = n - 1; i >= 0; i--) { if (d[i] < (+b[i] || 0)) { let j = i - 1; while (d[j] === 0) j--; d[j]--; for (let m = j + 1; m < i; m++) d[m] = 9; d[i] += 10; } } d.forEach((v, i) => { ca[i] = v !== o[i] ? v : ''; }); } else for (let i = n - 1; i > 0; i--) { c = (+a[i] || 0) + (+b[i] || 0) + c > 9 ? 1 : 0; ca[i - 1] = c || ''; }
    for (let i = 0; i < n; i++) { const st = (p.at ?? 1) + (n - 1 - i) * (p.each ?? 1), x = x0 + i * w, k = pop(A, st); g += text(H[i], x, 48, 30, C.blue) + text(a[i], x, 170, 78) + text(b[i], x, 265, 78) + at(x, 400, k, text(r[i], 0, 0, 86, C.coral)); const cs = p.op === '-' ? st - .3 : st + 1 * (p.each ?? 1) - .5; if (ca[i] !== '' && ca[i] !== undefined) g += at(x + (p.op === '-' ? 0 : 0), 90, pop(A, cs), `<rect x="-24" y="-24" width="48" height="40" rx="12" fill="${C.sun}"/>` + text(ca[i], 0, 8, 30)) + (p.op === '-' && A(cs) > .3 ? line(x - 26, 160, x + 26, 124, C.coral, 6) : ''); }
    return g + text(p.op === '-' ? '−' : '+', x0 - 105, 265, 78, C.teal) + line(x0 - 130, 300, x0 + (n - 1) * w + 60, 300, C.ink, 7);
  },
  // Two pan balance. p = {l: [sprite, label], r: [[label, at]...], lw, rw: [weights]}
  balance(p, A) {
    const on = p.r.map(([, a]) => ease(A(a) / .8)), rw = p.r.reduce((s, q, i) => s + (on[i] >= 1 ? q[2] : 0), 0), tilt = clamp((rw - p.lw) / p.lw, -1, 1) * 12, q = tilt * Math.PI / 180, dy = 300 * Math.sin(q);
    const pan = (x, y, inner) => line(x, y, x - 90, y + 140, C.ink, 4) + line(x, y, x + 90, y + 140, C.ink, 4) + inner + `<path d="M${x - 130} ${y + 140}h260q-16 50-130 50t-130-50z" fill="${C.teal}"/>`;
    let g = `<path d="M480 60h40v340h-40z" fill="#b8733f"/><rect x="380" y="396" width="240" height="36" rx="16" fill="#8a5a3c"/>` + line(200, 70 - dy, 800, 70 + dy, C.ink, 14) + `<circle cx="500" cy="70" r="22" fill="${C.sun}" stroke="${C.ink}" stroke-width="5"/>`;
    g += pan(200, 70 - dy, sprite(p.l[0], 200, 158 - dy, 120)) + text(p.l[1], 200, 330 - dy > 460 ? 455 : 325 - dy, 32);
    const m = p.r.length, bw = Math.min(110, 236 / Math.min(m, 4));
    g += pan(800, 70 + dy, p.r.map(([l], i) => on[i] <= 0 ? '' : `<g transform="translate(${800 + (i % 4 - (Math.min(m, 4) - 1) / 2) * bw} ${lerp(-60, 208 + dy - 34 - Math.floor(i / 4) * 66, on[i])})"><rect x="${-bw / 2 + 3}" y="-30" width="${bw - 6}" height="62" rx="10" fill="${C.sun}" stroke="${C.ink}" stroke-width="4"/>${text(l, 0, 9, Math.min(26, bw * .27))}</g>`).join(''));
    return g + (on.every(k => k >= 1) && !tilt ? chip('balanced!', 500, 455, 30, C.leaf, '#fff') : '');
  },
  // Jug filling with cups. p = {cup, n, total}
  jug(p, A) {
    const T = A(p.at ?? 1), each = p.each || .9, k = clamp(T / each, 0, p.n), h = 330 * k * p.cup / p.total; let g = `<path d="M560 40h230v350q0 30-30 30H590q-30 0-30-30z" fill="#ffffffb0" stroke="${C.ink}" stroke-width="8"/><path d="M790 110h50q30 0 30 30v90q0 30-30 30h-50" fill="none" stroke="${C.ink}" stroke-width="14"/><path d="M568 ${412 - h}h214v${Math.max(0, h - 20)}q0 22-22 22H590q-22 0-22-22z" fill="${C.blue}" opacity=".8"/>`;
    for (let i = 1; i <= 4; i++) g += line(566, 412 - 330 * i / 4, 610, 412 - 330 * i / 4, C.ink, 5) + text(p.total * i / 4 + ' ml', 622, 422 - 330 * i / 4, 24, C.ink, { a: 'start' });
    g += map(p.n, i => { const f = clamp(k - i); return `<g transform="translate(${90 + i % 5 * 92} ${150 + Math.floor(i / 5) * 130})"><path d="M-34-40h68l-9 80h-50z" fill="#fff" stroke="${C.ink}" stroke-width="5"/>${f < 1 ? `<path d="M${-30} ${-30 + 60 * f}h60l${-6 + 6 * f} ${62 - 60 * f}h${-48}z" fill="${C.blue}" opacity=".8"/>` : ''}</g>`; });
    return g + text(`${p.cup} ml cups`, 270, 60, 32) + chip(`${Math.floor(k)} cups = ${Math.floor(k) * p.cup} ml`, 280, 420, 34, C.blue, '#fff');
  },
  // Rows and columns of a sprite. p = {r, c, s, at}
  array(p, A) {
    const s = Math.min(420 / p.r, 760 / p.c, 110), x0 = 500 - (p.c - 1) * s / 2, y0 = 205 - (p.r - 1) * s / 2; let g = '';
    for (let r = 0; r < p.r; r++) { const T = A(p.at ?? 0) - r * (p.each ?? .5); g += p.box && T > 0 ? `<rect x="${x0 - s / 2}" y="${y0 + r * s - s / 2 + 3}" width="${p.c * s}" height="${s - 6}" rx="16" fill="#fff" opacity=".7"/>` : ''; for (let c = 0; c < p.c; c++) g += at(x0 + c * s, y0 + r * s, back((T - c * .05) / .35), sprite(p.s, 0, 0, s * .86)); }
    return g + (p.note ? at(500, 440, pop(A, p.na ?? 1), chip(p.note, 0, 0, 38, C.coral, '#fff')) : '');
  },
  // Bars to compare amounts. p.s = [[label, value, sprite, at]]
  bars(p, A) {
    const m = Math.max(...p.s.map(q => q[1])), h = 420 / p.s.length;
    return board(0, 0, 1000, 460) + p.s.map(([l, v, sp, a], i) => { const k = ease(A(a ?? i) / 1); return text(l, 30, 24 + h * i + h * .55, 30, C.ink, { a: 'start' }) + `<rect x="290" y="${24 + h * i + h * .2}" width="${510 * v / m * k}" height="${h * .55}" rx="14" fill="${HUES[i % 8]}"/>` + (k > 0 ? sprite(sp, 290 + 510 * v / m * k + 34, 24 + h * i + h * .47, h * .6) + (k > .95 ? text(v.toLocaleString('en-IN'), 300 + 510 * v / m + h * .35 + 20, 24 + h * i + h * .57, 32, C.ink, { a: 'start' }) : '') : ''); }).join('');
  },
  // Compass map. p.items = {N, S, E, W: [sprite, label, at]}
  compass(p, A) {
    const P = { N: [500, 70], S: [500, 390], E: [800, 230], W: [200, 230] };
    return board(40, -14, 920, 480, '#dff3c9') + line(500, 130, 500, 330, '#fff', 26) + line(270, 230, 730, 230, '#fff', 26) + sprite(p.mid || 'house', 500, 225, 120) + Object.entries(p.items).map(([k, [s, l, a]]) => at(P[k][0], P[k][1], pop(A, a), sprite(s, 0, 0, 104) + chip(({ N: 'North', S: 'South', E: 'East', W: 'West' })[k], k === 'E' || k === 'W' ? 0 : 130, k === 'E' || k === 'W' ? -84 : -16, 26, C.coral, '#fff') + chip(l, k === 'E' || k === 'W' ? 0 : 130, k === 'E' || k === 'W' ? 76 : 34, 24))).join('');
  },
  // Circle of living things joined by yarn. p.s = [[sprite, label]]
  web(p, A) {
    const n = p.s.length, pt = i => [500 + 380 * Math.cos(i / n * 2 * Math.PI - Math.PI / 2), 225 + 175 * Math.sin(i / n * 2 * Math.PI - Math.PI / 2)], L = p.links; let g = '';
    L.forEach(([a, b], i) => { const k = ease((A(p.at ?? 1) - i * .7) / .6); if (k > 0) { const [x, y] = pt(a), [u, v] = pt(b); g += line(x, y, lerp(x, u, k), lerp(y, v, k), HUES[i % 8], 7); } });
    return g + p.s.map(([s, l], i) => at(...pt(i), back((A(0) - i * .2) / .4), `<circle r="62" fill="#fffaf0"/>` + sprite(s, 0, -6, 84) + chip(l, 0, 58, 24))).join('');
  },
  // Water tank. p.s = [[sprite, label, floats, at]]
  tank(p, A, t) {
    const n = p.s.length, w = 900 / n;
    return p.s.map(([s, l, f, a], i) => { const T = A(a ?? i + 1), k = T < 0 ? 0 : clamp(T / 1.1), y = f ? lerp(20, 150, ease(k)) + (k >= 1 ? 6 * Math.sin(t * 2 + i) : 0) : lerp(20, 370, ease(clamp(T / 1.8))); return A(0) < i * .15 ? '' : sprite(s, 50 + w * i + w / 2, y, Math.min(120, w * .7)); }).join('') + `<rect x="40" y="150" width="920" height="290" rx="22" fill="#39b3dd" opacity=".5"/><path d="M40 110v308q0 30 30 30h860q30 0 30-30V110" fill="none" stroke="#fff" stroke-width="12"/>` + p.s.map(([, l, f, a], i) => at(50 + w * i + w / 2, 90, 1, text(l, 0, -100 + 100, 0)) + at(50 + w * i + w / 2, f ? 262 : 260, pop(A, (a ?? i + 1) + .45), chip(l + (f ? ' floats' : ' sinks'), 0, 0, Math.min(28, w / 8.2), f ? C.leaf : C.coral, '#fff'))).join('');
  },
  // Foil as sheet, ball and cup
  foil(p, A, t) {
    const S = ['<path d="M-80-6h160l-10 14h-140z" fill="#d5dbe3" stroke="#8d97a5" stroke-width="5"/>', '<circle r="36" fill="#d5dbe3" stroke="#8d97a5" stroke-width="5"/><path d="M-20-10l14 8M4-20l10 12M-8 14l16-6" stroke="#8d97a5" stroke-width="4"/>', '<path d="M-80-40h160l-26 66h-108z" fill="#d5dbe3" stroke="#8d97a5" stroke-width="5"/>'];
    return [['flat sheet', 1], ['tight ball', 0], ['cup or boat', 1]].map(([l, f], i) => { const T = A(i + (p.at ?? 1)); return T < 0 ? '' : `<g transform="translate(${200 + i * 300} ${f ? lerp(0, i === 2 ? 162 : 150, ease(T)) + 5 * Math.sin(t * 2) : lerp(0, 395, ease(T / 1.6))})">${S[i]}</g>`; }).join('') + `<rect x="40" y="150" width="920" height="290" rx="22" fill="#39b3dd" opacity=".5"/><path d="M40 110v308q0 30 30 30h860q30 0 30-30V110" fill="none" stroke="#fff" stroke-width="12"/>` + [['flat sheet: floats', 1], ['tight ball: sinks', 0], ['cup or boat: floats', 1]].map(([l, f], i) => at(200 + i * 300, 270, pop(A, i + (p.at ?? 1) + .4), chip(l, 0, 0, 27, f ? C.leaf : C.coral, '#fff'))).join('');
  },
  // Spinner with the hole in the middle and off to one side
  spinner(p, A, t) {
    const S = (x, off, wob, l, a) => A(a) < 0 ? '' : `<g transform="translate(${x} ${200 + 6 * wob * Math.sin(t * 9)}) rotate(${wob * 16 * Math.sin(t * 7)})"><g transform="scale(1 .42)"><g transform="rotate(${t * 320 % 360})"><g transform="translate(${off} 0)"><circle r="130" fill="${C.sun}" stroke="${C.ink}" stroke-width="8"/>${map(6, i => `<path transform="rotate(${i * 60})" d="M0 0L0-126A126 126 0 0 1 109-63z" fill="${HUES[i]}"/>`)}</g></g></g><path d="M-6-90h12v170l-6 26-6-26z" fill="#8a5a3c"/></g>` + at(x, 400, pop(A, a + .4), chip(l, 0, 0, 30, wob ? C.coral : C.leaf, '#fff'));
    return S(260, 0, 0, 'hole in the centre: spins well', p.at?.[0] ?? 0) + S(760, 56, 1, 'hole at one side: wobbles', p.at?.[1] ?? 1);
  },
  // Sun, stick and shadow through the day. Moves with narration.
  shadow(p, A) {
    const k = A(0) > 90 ? .16 : clamp(A(p.at ?? 1) / (p.dur || 9), 0, 1) * .8 + .1, a = Math.PI * (1 - k), sx = 500 + 420 * Math.cos(a), sy = 380 - 340 * Math.sin(a), L = clamp(-Math.cos(a) / Math.sin(a), -2.6, 2.6) * 120;
    return `<path d="M80 380A420 340 0 0 1 920 380" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="6 16"/>` + `<circle cx="${sx}" cy="${sy}" r="62" fill="#ffe58a" opacity=".6"/><circle cx="${sx}" cy="${sy}" r="42" fill="${C.sun}"/><path d="M494 380L506 380L${506 + L} 412L${490 + L} 412z" fill="${C.ink}" opacity=".45"/><ellipse cx="${498 + L}" cy="412" rx="${20 + Math.abs(L) * .08}" ry="9" fill="${C.ink}" opacity=".45"/>` + sprite('woman-standing', 500, 305, 165) + chip('East', 80, 440, 28) + chip('West', 920, 440, 28) + chip(k < .33 ? 'morning: long shadow' : k < .62 ? 'noon: short shadow' : 'evening: long shadow', 500, 450, 32, C.coral, '#fff');
  },
  // Torch, stick and wall
  torch(p, A) {
    const k = A(0) > 90 ? .3 : .5 + .5 * Math.cos(clamp(A(p.at ?? 1) / 6) * Math.PI * 2), x = 260 + 330 * (1 - k), H = 46 * (900 - 130) / (x - 130);
    return `<rect width="1000" height="460" rx="28" fill="#2a2450"/><path d="M130 230L900 ${230 - 225}V${230 + 225}z" fill="#ffe58a" opacity=".45"/><rect x="890" y="0" width="60" height="460" fill="#fff3cf"/><rect x="890" y="${230 - Math.min(H, 220)}" width="60" height="${2 * Math.min(H, 220)}" fill="#3b1f2b" opacity=".8"/>` + `<path d="M30 205h70l34-24v98l-34-24H30z" fill="${C.coral}"/>` + `<rect x="${x - 9}" y="184" width="18" height="92" rx="8" fill="#c98a4b"/>` + text(k > .5 ? 'close to the light: big shadow' : 'far from the light: small shadow', 480, 430, 34, '#fff');
  },
  // Moon phases. p.s = [[phase 0..1, label, at]]
  moon(p, A) {
    const n = p.s.length, w = 1000 / n, r = Math.min(100, w * .4);
    return p.s.map(([f, l, a], i) => { const c = Math.cos(f * 2 * Math.PI), rx = Math.abs(c) * r, wax = f <= .5; const d = f === 0 ? '' : f === .5 ? `<circle r="${r}" fill="#ffeeb0"/>` : `<path transform="scale(${wax ? 1 : -1} 1)" d="M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx} ${r} 0 0 ${c > 0 ? 0 : 1} 0 ${-r}z" fill="#ffeeb0"/>`; return at(w * i + w / 2, 170, pop(A, a ?? i), `<circle r="${r}" fill="#3a3f78" stroke="#8088c4" stroke-width="3" />` + d) + at(w * i + w / 2, 340, pop(A, a ?? i), chip(l, 0, 0, Math.min(30, w / 8))); }).join('');
  },
  // Braille cells. p.w = 'cat'
  braille(p, A) {
    const M = { a: '1', b: '12', c: '14', d: '145', e: '15', f: '124', g: '1245', h: '125', i: '24', j: '245', k: '13', l: '123', m: '134', n: '1345', o: '135', p: '1234', q: '12345', r: '1235', s: '234', t: '2345', u: '136', v: '1236', w: '2456', x: '1346', y: '13456', z: '1356' }, L = [...p.w], w = Math.min(200, 960 / L.length);
    return L.map((c, i) => at(500 + (i - (L.length - 1) / 2) * w, 180, pop(A, p.at?.[i] ?? 1 + i * .25), board(-w * .42, -150, w * .84, 260) + map(6, j => { const on = M[c].includes(j + 1); return `<circle cx="${j < 3 ? -w * .17 : w * .17}" cy="${-96 + j % 3 * 76}" r="${on ? w * .12 : w * .045}" fill="${on ? C.blue : '#cbbfae'}"/>`; }) + text(c, 0, 178, 56, C.coral))).join('');
  },
  // Lagori stones. p.n stones stacked; topple at line p.hit
  stones(p, A) {
    const h = p.hit === undefined ? -1 : A(p.hit), k = p.hit === undefined ? 0 : clamp(h / .8), n = p.build === undefined ? 7 : clamp(Math.floor(A(p.build) * 1.4), 0, 7);
    let g = map(7, i => { if (p.build !== undefined && i >= n) return ''; const w = 210 - i * 18, y = 400 - i * 46, dir = i % 2 ? 1 : -1; return `<g transform="translate(${500 + dir * k * (120 + i * 46)} ${lerp(y, 410, k * k)}) rotate(${dir * k * 70 * (i % 3)})"><rect x="${-w / 2}" y="-22" width="${w}" height="42" rx="20" fill="${['#b7a99a', '#cbbba8', '#a59686'][i % 3]}" stroke="${C.ink}" stroke-width="5"/></g>`; });
    if (p.hit !== undefined && h > -1.2) g += `<circle cx="${lerp(-80, 420, clamp((h + 1.2) / 1.2)) - k * 120}" cy="${lerp(120, 260, clamp((h + 1.2) / 1.2)) + k * 130}" r="34" fill="${C.coral}" stroke="${C.ink}" stroke-width="5"/>`;
    return g + (p.note ? at(500, 30, pop(A, p.na ?? 0), chip(p.note, 0, 0, 34)) : '');
  },
  // Hekko circle: chain of people inside and tigers outside
  hekko(p, A, t) {
    return `<ellipse cx="500" cy="240" rx="330" ry="190" fill="#f3d39b" stroke="#fff" stroke-width="12"/>` + map(6, i => { const a = i / 6 * 2 * Math.PI + t * .2; return sprite(i % 2 ? 'boy' : 'girl', 500 + 170 * Math.cos(a), 240 + 90 * Math.sin(a), 92); }) + (A(1) > 0 ? [[90, 120], [910, 130], [110, 390], [890, 390]].map(([x, y], i) => sprite('tiger-face', x + 30 * Math.sin(t * 2 + i), y, 100)).join('') : '') + chip('Aami: people, inside', 500, 30, 30, C.teal, '#fff', pop(A, 0)) + (A(1) > 0 ? chip('Aakho: tigers, outside', 500, 452, 30, C.coral, '#fff', pop(A, 1)) : '');
  },
  // Word cards on a board. p.s = [[text, at, color]] ; p.cols
  cards(p, A) {
    const n = p.s.length, c = p.cols || (n > 6 ? 3 : n > 3 ? 2 : 1), r = Math.ceil(n / c), w = 980 / c - 20, h = Math.min(130, 450 / r - 16), s = p.size || Math.min(44, h * .4);
    return p.s.map(([x, a, col], i) => { const L = wrap(x, s, w - 40), X = 10 + (i % c) * (w + 20) + w / 2, Y = 225 + (Math.floor(i / c) - (r - 1) / 2) * (h + 16); return at(X, Y, pop(A, a ?? i), `<rect x="${-w / 2}" y="${-h / 2 + 7}" width="${w}" height="${h}" rx="26" fill="${C.ink}" opacity=".18"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="${col || '#fffaf0'}"/>` + L.map((q, j) => text(q, 0, s * .34 + (j - (L.length - 1) / 2) * s * 1.08, s, col && col !== C.sun ? '#fff' : C.ink)).join('')); }).join('');
  },
  // Swap one word for another: p.s = [[before, after, at]]
  swap(p, A) {
    const n = p.s.length, h = 440 / n;
    return p.s.map(([a, b, l], i) => at(500, h * i + h / 2 + 4, pop(A, l ?? i), chip(a, -270, 0, p.size || 36) + arrow(-60, 0, 60, 0) + (A((l ?? i) + .45) > 0 ? chip(b, 270, 0, p.size || 36, HUES[(i + 1) % 8], [2, 4].includes((i + 1) % 8) ? C.ink : '#fff', back(A((l ?? i) + .45) / .4)) : ''))).join('');
  },
  // Balanced plate
  plate(p, A) {
    const S = [[Math.PI * -.5, Math.PI * .6, C.leaf, 'Protective: most', ['carrot', 'tomato', 'leafy-green', 'tangerine'], 1], [Math.PI * .6, Math.PI * 1.1, C.coral, 'Body-building', ['egg', 'beans', 'glass-of-milk'], 2], [Math.PI * 1.1, Math.PI * 1.5, C.sun, 'Energy: some', ['cooked-rice', 'banana'], 3]], r = 205;
    return `<circle cx="500" cy="230" r="232" fill="#fff"/><circle cx="500" cy="230" r="215" fill="#f0f4f7"/>` + S.map(([a, b, c, l, ic, n]) => { const T = pop(A, p.at?.[n - 1] ?? n), m = (a + b) / 2; return T <= 0 ? '' : `<g transform="translate(500 230) scale(${Math.min(T, 1.05)})"><path d="M0 0L${r * Math.cos(a)} ${r * Math.sin(a)}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${r * Math.cos(b)} ${r * Math.sin(b)}z" fill="${c}"/>` + ic.map((q, i) => { const g = a + (b - a) * (i + .5) / ic.length; return sprite(q, 128 * Math.cos(g), 128 * Math.sin(g), 78); }).join('') + '</g>' + chip(l, n === 1 ? 850 : n === 2 ? 160 : 150, n === 1 ? 230 : n === 2 ? 330 : 90, 28, c, n === 3 ? C.ink : '#fff', Math.min(T, 1)); }).join('');
  },
};
