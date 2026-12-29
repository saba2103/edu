// Jointed cartoon people drawn on a canvas. Feet stand on (0, 0); facing right, flip the canvas for left.
const TAU = Math.PI * 2, R2D = Math.PI / 180;
const lerp = (a, b, k) => a + (b - a) * k;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = x => (x = clamp(x), x * x * (3 - 2 * x));
export const back = x => { x = clamp(x); const c = 1.9; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };

/** Darken (k < 0) or lighten (k > 0) a hex colour. */
export function shade(h, k) {
  const n = parseInt(h.slice(1), 16), f = v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k);
  return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`;
}

// ---------- poses. Angles are degrees from straight down, forward is positive.
// n: near arm, f: far arm [shoulder, elbow bend], N/F: legs [hip, knee bend back], y: jump, lean, head
const P0 = { n: [-10, 14], f: [12, 14], N: [-3, 0], F: [4, 0], y: 0, lean: 0, head: 0 };
const p = o => ({ ...P0, ...o });
const S = Math.sin;
export const POSES = {
  idle: t => p({ n: [-9 + 2 * S(t * 2), 16], f: [13 - 2 * S(t * 2), 16], lean: .8 * S(t * 1.3), head: 1.5 * S(t * 1.1) }),
  talk: t => p({ n: [18 + 14 * S(t * 3.1), 78 + 18 * S(t * 4.3)], f: [22 + 8 * S(t * 2.3 + 1), 40 + 14 * S(t * 3.7)], lean: 2 * S(t * 1.7), head: 4 * S(t * 2.6) }),
  explain: t => p({ n: [34 + 10 * S(t * 2.3), 74 + 14 * S(t * 3.1)], f: [58 + 8 * S(t * 2.9), 52 + 12 * S(t * 2.1)], lean: 2, head: 4 * S(t * 2.2) }),
  walk: (t, v = 1) => { const a = t * 7.4 * v, s = S(a); return p({ n: [-26 * s, 18 + 6 * s], f: [26 * s, 18 - 6 * s], N: [25 * s, 8 + 30 * Math.max(0, Math.cos(a))], F: [-25 * s, 8 + 30 * Math.max(0, -Math.cos(a))], lean: 3, head: 1.5 * S(a * 2) }); },
  run: (t, v = 1) => { const a = t * 13 * v, s = S(a), c = Math.cos(a); return p({ n: [-52 * s - 4, 84], f: [52 * s - 4, 84], N: [46 * s + 8, 20 + 62 * Math.max(0, c)], F: [-46 * s + 8, 20 + 62 * Math.max(0, -c)], y: 11 * Math.abs(c), lean: 14, head: -8 }); },
  wave: t => p({ n: [-10, 16], f: [142 + 6 * S(t * 9), 24 * S(t * 9) + 10], head: 5 * S(t * 3), lean: -2 }),
  cheer: t => { const j = Math.abs(S(t * 6)); return p({ n: [-150 + 10 * S(t * 12), -14], f: [150 - 10 * S(t * 12), 14], N: [-9 * j - 3, 26 * (1 - j)], F: [12 * j + 3, 26 * (1 - j)], y: 40 * j, head: -7 }); },
  proud: t => p({ n: [-34, 104], f: [40, -104], lean: -4 + S(t * 2), head: -5 }),
  point: t => p({ n: [-12, 18], f: [92 + 2 * S(t * 4), 2], lean: 4, head: 2 }),
  pointup: t => p({ n: [-12, 20], f: [148 + 3 * S(t * 5), 4], lean: -3, head: -10 }),
  think: t => p({ n: [38, 128], f: [40, 82], head: 7 + 3 * S(t * 1.6), lean: 2 }),
  sad: t => p({ n: [2, 8], f: [8, 8], head: 17 + 1.5 * S(t * 1.4), lean: 7 }),
  cry: t => p({ n: [52, 118 + 5 * S(t * 11)], f: [58, 112 - 5 * S(t * 11)], head: 14 + 2 * S(t * 9), lean: 8 }),
  shock: t => p({ n: [58, 112], f: [66, 104], lean: -9, head: -7, y: 5 * Math.max(0, S(t * 14)) * Math.exp(-t * 2) }),
  clap: t => { const k = 13 * S(t * 15); return p({ n: [46 + k, 72 - k], f: [62 - k, 48 + k], head: 3 * S(t * 5), y: 3 * Math.abs(S(t * 7)) }); },
  carry: t => p({ n: [42, 58], f: [50, 48], lean: -3, head: 2 * S(t) }),
  offer: t => p({ n: [56 + 2 * S(t * 2), 30], f: [66 + 2 * S(t * 2), 20], lean: 5, head: 3 }),
  hug: t => p({ n: [74, 38], f: [84, 30], lean: 7 + 1.5 * S(t * 3), head: 9 }),
  crouch: t => p({ n: [42, 34], f: [54, 26], N: [72, 118], F: [92, 124], lean: 26 + S(t * 3), head: -12 }),
  pick: t => p({ n: [26, 14], f: [38, 10], N: [42, 74], F: [56, 82], lean: 52 + 2 * S(t * 3), head: -18 }),
  duck: t => p({ n: [-140, -80], f: [126, 70], N: [80, 128], F: [98, 130], lean: 32, head: 20 + 2 * S(t * 16) }),
  sit: t => p({ n: [28 + 2 * S(t * 2), 52], f: [36, 46], N: [84, 86], F: [90, 90], lean: 2 + S(t * 1.3), head: 2 * S(t * 1.1) }),
  sitfloor: t => p({ n: [22, 58], f: [34, 52], N: [78, 150], F: [92, 146], lean: 4 + S(t * 1.3), head: 2 * S(t * 1.1) }),
  write: t => p({ n: [32 + 3 * S(t * 9), 66 + 5 * S(t * 7)], f: [44, 52], N: [84, 86], F: [90, 90], lean: 13, head: 17 }),
  read: t => p({ n: [38, 74], f: [48, 64], head: 14 + 1.5 * S(t * 1.5), lean: 2 }),
  lie: t => p({ n: [6, 20], f: [10, 12], N: [0, 4], F: [6, 4], lean: S(t), head: 0 }),
  dance: t => p({ n: [-110 - 34 * S(t * 7), -30], f: [120 - 34 * S(t * 7), 30], N: [-14 * S(t * 7), 20 + 16 * S(t * 7)], F: [16 * S(t * 7), 20 - 16 * S(t * 7)], y: 8 * Math.abs(S(t * 7)), lean: 6 * S(t * 7), head: -6 * S(t * 7) }),
  push: t => p({ n: [76, 14], f: [86, 8], N: [-34, 8], F: [30, 34], lean: 24 + 2 * S(t * 8), head: -10 }),
  pull: t => p({ n: [66, 10], f: [74, 6], N: [36, 20], F: [-14, 30], lean: -20 + 2 * S(t * 7), head: 6 }),
  hold: t => p({ n: [60, 92], f: [-4, 14], head: 3 * S(t * 1.6) }),
  drive: t => p({ n: [58 + 3 * S(t * 3), 40], f: [66 - 3 * S(t * 3), 34], N: [84, 70], F: [90, 74], lean: -2, head: S(t * 2) }),
  cycle: t => { const a = t * 8, s = S(a), c = Math.cos(a); return p({ n: [54, 22], f: [60, 18], N: [58 + 22 * s, 62 + 26 * c], F: [58 - 22 * s, 62 - 26 * c], lean: 20, head: -14 }); },
  // one-shot actions: u is seconds since the action began
  throw: u => { const k = u < .75 ? ease(u / .6) : 1, r = ease((u - .75) / .16), e = ease((u - 1.1) / .4); return p({ n: [lerp(lerp(-10, -128, k), 84, r) - 60 * e, lerp(lerp(14, 74, k), 4, r)], f: [lerp(lerp(12, 92, k), -24, r), 16], N: [lerp(lerp(-3, -24, k), -40, r) * (1 - e), 10], F: [lerp(lerp(4, 40, k * (1 - r)), 28, r) * (1 - e), 26 * k * (1 - r) + 14 * r], lean: lerp(lerp(0, -20, k), 24, r) * (1 - .7 * e), head: lerp(0, -4, k) }); },
  jump: u => { const j = clamp((u - .18) / .72), h = 4 * j * (1 - j); return p({ n: [20 + 130 * h, 24], f: [30 + 130 * h, 24], N: [20 + 34 * h, 34 + 62 * h], F: [30 + 44 * h, 40 + 70 * h], y: 118 * h, lean: 10 - 6 * h, head: -4 }); },
  slide: u => p({ n: [96, 12], f: [104, 8], N: [58, 30], F: [96, 8], lean: -26 + 40 * ease((u - .7) / .3), head: 12 }),
  place: u => p({ n: [70 + 16 * ease(u / .7), 20], f: [40, 60], N: [70, 116], F: [88, 120], lean: 22, head: 2 }),
  bow: u => { const k = ease(u / .5) * (1 - ease((u - 1.3) / .5)); return p({ n: [40 * k - 10 * (1 - k), 110 * k + 14 * (1 - k)], f: [44 * k + 12 * (1 - k), 106 * k + 14 * (1 - k)], lean: 24 * k, head: 14 * k }); },
  fall: u => p({ n: [140, 30], f: [150, 20], N: [70, 40], F: [80, 50], lean: -44 * ease(u / .3), head: 10 }),
};
export const mix = (A, B, k) => { const m = (a, b) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; return { n: m(A.n, B.n), f: m(A.f, B.f), N: m(A.N, B.N), F: m(A.F, B.F), y: lerp(A.y, B.y, k), lean: lerp(A.lean, B.lean, k), head: lerp(A.head, B.head, k) }; };

// ---------- drawing helpers
const INK = 'rgba(66,28,36,.92)';
function tube(c, pts, w, col, line = 3.2) {
  c.lineCap = c.lineJoin = 'round';
  const path = () => { c.beginPath(); c.moveTo(...pts[0]); if (pts.length === 3) { const [a, b, d] = pts; const k = .22; c.lineTo(lerp(b[0], a[0], k), lerp(b[1], a[1], k)); c.quadraticCurveTo(b[0], b[1], lerp(b[0], d[0], k), lerp(b[1], d[1], k)); c.lineTo(...d); } else for (const q of pts.slice(1)) c.lineTo(...q); };
  if (line) { path(); c.strokeStyle = INK; c.lineWidth = w + line * 2; c.stroke(); }
  path(); c.strokeStyle = col; c.lineWidth = w; c.stroke();
}
function blob(c, d, fill, line = 3.2) { c.beginPath(); d(c); if (line) { c.lineWidth = line * 2; c.lineJoin = 'round'; c.strokeStyle = INK; c.stroke(); } c.fillStyle = fill; c.fill(); }
const oval = (c, x, y, a, b, r = 0) => { c.beginPath(); c.ellipse(x, y, a, b, r, 0, TAU); };
const joint = (x, y, a, l) => [x + S(a * R2D) * l, y + Math.cos(a * R2D) * l];

const SIZE = {
  kid: { leg: 88, torso: 80, R: 56, ua: 40, fa: 37, w: 18, sh: 25, hip: 21 },
  small: { leg: 66, torso: 68, R: 55, ua: 33, fa: 30, w: 17, sh: 23, hip: 20 },
  adult: { leg: 142, torso: 112, R: 54, ua: 58, fa: 54, w: 22, sh: 36, hip: 28 },
  old: { leg: 124, torso: 106, R: 54, ua: 55, fa: 51, w: 21, sh: 34, hip: 29 },
};

/** Draw one person. s: look, P: pose, F: { mood, mouth 0..1, blink, look [x, y], hold(c) } */
export function person(c, s, P, F = {}) {
  const z = SIZE[s.size || 'kid'], w = z.w, skin = s.skin || '#c98a5e', top = s.top || '#ff6b4a', bot = s.bottom || '#2f5fa8', shoe = s.shoe || '#5a3a2c';
  // legs first decide how high the hips are, so somebody always touches the ground
  const legs = [[-z.hip * .42, P.N], [z.hip * .46, P.F]].map(([x, [a, k]]) => { const kn = joint(x, 0, a, z.leg / 2), ft = joint(...kn, a - k, z.leg / 2); return { x, kn, ft, a: a - k }; });
  const low = Math.max(legs[0].ft[1], legs[1].ft[1], z.leg * .34), hy = -low - 8 - (P.y || 0);
  c.save(); c.translate(0, hy);
  const t = P.lean * R2D, up = (x, y) => [x * Math.cos(t) - y * S(t), x * S(t) + y * Math.cos(t)];
  const shY = -z.torso + 9, nS = up(-z.sh * .72, shY), fS = up(z.sh * .66, shY);
  const arm = (o, [a, e]) => { const el = joint(...o, a, z.ua), ha = joint(...el, a + e, z.fa); return { o, el, ha, a: a + e }; };
  const A = { n: arm(nS, P.n), f: arm(fS, P.f) };
  const sl = s.sleeve ?? (s.wear === 'tee' || s.wear === 'frock' || s.wear === 'uniform' ? .62 : 1.75);
  const drawArm = (q, dim) => {
    const sk = dim ? shade(hex(skin), -.09) : skin, tc = dim ? shade(hex(s.sleeveCol || top), -.12) : s.sleeveCol || top;
    tube(c, [q.o, q.el, q.ha], w * .84, sk);
    blob(c, d => d.ellipse(q.ha[0], q.ha[1], w * .56, w * .52, 0, 0, TAU), sk, 2.6);
    const cut = sl <= 1 ? [q.o, [lerp(q.o[0], q.el[0], sl), lerp(q.o[1], q.el[1], sl)]] : [q.o, q.el, [lerp(q.el[0], q.ha[0], sl - 1), lerp(q.el[1], q.ha[1], sl - 1)]];
    c.lineCap = 'butt'; tube(c, cut, w * 1.08, tc);
    if (s.bangle) { const b = [lerp(q.el[0], q.ha[0], .78), lerp(q.el[1], q.ha[1], .78)]; blob(c, d => d.ellipse(b[0], b[1], w * .52, 3.4, -q.a * R2D, 0, TAU), s.bangle, 1.2); }
  };
  const long = s.long ?? (['kurta', 'salwar', 'dhoti', 'saree', 'uniformlong', 'coat', 'police', 'suit'].includes(s.wear));
  const drawLeg = (L, dim) => {
    const sk = dim ? shade(hex(skin), -.09) : skin, bc = dim ? shade(hex(bot), -.14) : bot;
    tube(c, [[L.x, 0], L.kn, L.ft], w * .92, long ? bc : sk);
    if (!long && s.sock) tube(c, [[lerp(L.kn[0], L.ft[0], .45), lerp(L.kn[1], L.ft[1], .45)], L.ft], w * .92, s.sock, 0);
    if (!long) tube(c, [[L.x, 0], [lerp(L.x, L.kn[0], .82), lerp(0, L.kn[1], .82)]], w * 1.42, bc);
    else tube(c, [[L.x, 0], L.kn, [lerp(L.kn[0], L.ft[0], .86), lerp(L.kn[1], L.ft[1], .86)]], w * 1.16, bc);
    c.save(); c.translate(...L.ft); c.rotate(clamp(-L.a, -70, 60) * R2D * .7);
    blob(c, d => { d.moveTo(-10, -6); d.quadraticCurveTo(4, -13, 17, -3); d.quadraticCurveTo(24, 8, 14, 9); d.lineTo(-9, 9); d.quadraticCurveTo(-15, 2, -10, -6); }, dim ? shade(hex(shoe), -.15) : shoe, 2.8); c.restore();
  };
  if (F.behind) F.behind(c, A);
  drawArm(A.f, true); if (F.holdf) { c.save(); c.translate(...A.f.ha); F.holdf(c); c.restore(); }
  // plaits and long hair hang behind the body
  const hc = up(0, -z.torso - z.R * .74), hr = t * .4 + P.head * R2D;
  c.save(); c.translate(...hc); c.rotate(hr); c.scale(z.R / 50, z.R / 50); hairBack(c, s, P); c.restore();
  drawLeg(legs[1], true); drawLeg(legs[0], false);
  // the body
  c.save(); c.rotate(t);
  const T = z.torso, sh = z.sh, hp = z.hip, g = c.createLinearGradient(-sh, 0, sh * 1.2, 0); g.addColorStop(0, shade(hex(top), .1)); g.addColorStop(.55, top); g.addColorStop(1, shade(hex(top), -.16));
  tube(c, [[0, -T + 4], [0, -T - 12]], w * .95, shade(hex(skin), -.08));
  const skirt = { kurta: .52, salwar: .62, frock: .56, saree: 1, dhoti: .34, coat: .8, police: .08, uniform: .06, uniformlong: .06, tee: .06, suit: .12, skirt: .06 }[s.wear || 'tee'] * z.leg;
  const kn = legs.map(l => l.kn[0]), sw = clamp(skirt / (z.leg / 2)), lx = Math.min(0, ...kn) * sw * .9, rx = Math.max(0, ...kn) * sw * .9;
  const flare = { frock: 20, saree: 6, coat: 8, salwar: 8, kurta: 5 }[s.wear] || 1, cr = P.N[1] > 70 ? .45 : 1;
  blob(c, d => {
    d.moveTo(-sh * .55, -T); d.quadraticCurveTo(-sh * 1.12, -T + 2, -sh * 1.05, -T + 22); d.lineTo(-hp, -6);
    d.lineTo(-hp - flare + lx, 6 + skirt * cr); d.quadraticCurveTo((lx + rx) / 2, 13 + skirt * cr, hp + flare + rx, 6 + skirt * cr); d.lineTo(hp, -6);
    d.lineTo(sh * 1.02, -T + 22); d.quadraticCurveTo(sh * 1.06, -T + 2, sh * .5, -T); d.quadraticCurveTo(0, -T + 9, -sh * .55, -T);
  }, g);
  details(c, s, z, { T, sh, hp, skirt: skirt * cr, lx, rx, flare, top, bot, skin });
  c.restore();
  // the head
  c.save(); c.translate(...hc); c.rotate(hr); c.scale(z.R / 50, z.R / 50); head(c, s, F, skin); c.restore();
  drawArm(A.n, false); if (F.hold) { c.save(); c.translate(...A.n.ha); F.hold(c, A.n); c.restore(); }
  c.restore();
}
const hexes = {}; // turns rgb() strings from shade() back into hex so that they can be shaded again
const hex = v => v[0] === '#' ? v : hexes[v] ||= '#' + v.match(/\d+/g).slice(0, 3).map(n => (+n).toString(16).padStart(2, '0')).join('');

function details(c, s, z, { T, sh, hp, skirt, lx, rx, flare, top, bot, skin }) {
  const L = (a, col, w = 3) => { c.beginPath(); c.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke(); };
  const v = (k = 13, col = shade(hex(skin), -.04)) => { c.beginPath(); c.moveTo(-9, -T + 1); c.lineTo(3, -T + k); c.lineTo(14, -T + 1); c.closePath(); c.fillStyle = col; c.fill(); };
  const e = s.trim || shade(hex(top), -.3);
  if (s.wear === 'kurta' || s.wear === 'dhoti') { v(12); L([3, -T + 12, 3, -T + 42], e, 4); for (const y of [20, 30]) { c.fillStyle = '#fff'; oval(c, 3, -T + y, 2, 2); c.fill(); } L([-hp - flare + lx + 3, skirt + 1, hp + flare + rx - 3, skirt + 1], e, 4); }
  if (s.wear === 'salwar') { v(12); L([-hp - flare + lx + 3, skirt + 1, hp + flare + rx - 3, skirt + 1], e, 5); c.beginPath(); c.moveTo(-sh * .8, -T + 6); c.quadraticCurveTo(4, -T + 34, sh * .8, -T + 6); c.lineTo(sh * .9, -T + 16); c.quadraticCurveTo(4, -T + 52, -sh * .92, -T + 16); c.closePath(); c.fillStyle = s.scarf || '#ffc928'; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.2; c.stroke(); }
  if (s.wear === 'frock') { L([-hp + 1, -8, hp - 1, -8], e, 8); L([-hp - flare + lx + 4, skirt, hp + flare + rx - 4, skirt], e, 5); c.beginPath(); c.arc(-4, -T + 6, 9, 0, Math.PI); c.arc(11, -T + 6, 9, 0, Math.PI); c.fillStyle = '#fff'; c.fill(); }
  if (s.wear === 'saree') { c.beginPath(); c.moveTo(-sh * .9, -T + 8); c.quadraticCurveTo(-4, -T * .55, hp + 2, -18); c.lineTo(hp + 3, 10); c.quadraticCurveTo(-8, -T * .38, -sh * 1.02, -T + 34); c.closePath(); c.fillStyle = s.pallu || shade(hex(top), .22); c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); L([-hp - flare + lx + 4, skirt - 2, hp + flare + rx - 4, skirt - 2], e, 9); for (const x of [2, 9, 16]) L([x, 8, x + rx * .5 + 2, skirt - 10], shade(hex(top), -.2), 2.4); }
  if (s.wear === 'uniform' || s.wear === 'uniformlong') { v(10); L([4, -T + 12, 4, -T + 40], s.tie || '#c2352b', 8); L([-hp + 1, 0, hp - 1, 0], shade(hex(bot), -.3), 6); }
  if (s.wear === 'police') { v(9); L([-hp + 1, -4, hp - 1, -4], '#4a2f22', 8); c.fillStyle = '#ffc928'; c.fillRect(0, -9, 10, 10); oval(c, 14, -T + 30, 5, 5); c.fill(); L([-sh * .5, -T + 18, sh * .1, -T + 18], '#ffc928', 3); }
  if (s.wear === 'coat') { v(16, '#fff'); L([4, -T + 16, 4 + (lx + rx) / 2, skirt], e, 3); for (const y of [30, 48, 66]) { c.fillStyle = '#ffd76a'; oval(c, -3, -T + y, 2.6, 2.6); c.fill(); } }
  if (s.wear === 'suit') { v(26, '#fff'); L([3, -T + 8, 3, -T + 26], '#c2352b', 5); }
  if (s.badge) { c.save(); c.translate(1, -T * .52); s.badge(c); c.restore(); }
  if (s.stripe) { L([-hp - 2, -T * .42, hp + 1, -T * .42], s.stripe, 9); }
}

// ---------- heads, in a box where the head has radius 50
const dark = s => s.hairCol || '#2a1a1c';
function hairBack(c, s) {
  const h = dark(s), P = d => blob(c, d, h);
  if (s.hair === 'plaits') for (const x of [-46, 40]) { for (let i = 0; i < 4; i++) P(d => d.ellipse(x + (x < 0 ? -2 : 2) * i, 26 + i * 15, 11 - i, 10, 0, 0, TAU)); blob(c, d => { const X = x + (x < 0 ? -8 : 8); d.moveTo(X, 84); d.lineTo(X - 14, 76); d.lineTo(X - 14, 94); d.lineTo(X, 86); d.lineTo(X + 14, 94); d.lineTo(X + 14, 76); d.closePath(); }, s.ribbon || '#ff4f6d', 2.4); }
  if (s.hair === 'pony') P(d => { d.moveTo(-34, -34); d.bezierCurveTo(-82, -44, -86, 20, -66, 46); d.bezierCurveTo(-60, 20, -44, 8, -38, -6); });
  if (s.hair === 'long') P(d => { d.moveTo(-50, -10); d.bezierCurveTo(-64, 30, -60, 70, -44, 78); d.lineTo(34, 78); d.bezierCurveTo(54, 60, 52, 20, 48, -8); });
  if (s.hair === 'bob') P(d => { d.moveTo(-52, -10); d.bezierCurveTo(-64, 26, -56, 44, -40, 46); d.lineTo(36, 46); d.bezierCurveTo(56, 40, 58, 20, 50, -10); });
  if (s.hair === 'bun') { P(d => d.ellipse(-40, -26, 24, 22, 0, 0, TAU)); if (s.flower) for (let i = 0; i < 5; i++) blob(c, d => d.ellipse(-44 + 13 * Math.cos(i * 1.26), -8 + 9 * S(i * 1.26), 6, 6, 0, 0, TAU), '#fff', 1.4); }
  if (s.hair === 'braid') for (let i = 0; i < 6; i++) P(d => d.ellipse(-40 - i * 1.5, 14 + i * 14, 12 - i, 9, 0, 0, TAU));
}
const BROW = { happy: [-2, 0], calm: [0, 0], sad: [-3, -9], worry: [-5, -11], angry: [3, 11], shock: [-10, 0], laugh: [-5, 0], brave: [2, 7], sly: [0, 5], sleepy: [2, -3], proud: [-4, 0] };
function head(c, s, F, skin) {
  const m = F.mood || 'happy', h = dark(s), P = (d, l) => blob(c, d, h, l), sk2 = shade(hex(skin), -.12), fx = 8;
  if (s.hair !== 'hijab') { blob(c, d => d.ellipse(-45, 8, 10, 13, -.15, 0, TAU), sk2); c.beginPath(); c.arc(-45, 8, 5, .6, 4.4); c.strokeStyle = shade(hex(skin), -.35); c.lineWidth = 2.4; c.stroke(); if (s.earring) { oval(c, -46, 24, 5, 5); c.fillStyle = s.earring; c.fill(); c.lineWidth = 1.5; c.strokeStyle = INK; c.stroke(); } }
  const g = c.createRadialGradient(-8, -14, 8, 0, 6, 62); g.addColorStop(0, shade(hex(skin), .13)); g.addColorStop(.6, skin); g.addColorStop(1, sk2);
  blob(c, d => { d.moveTo(-46, -8); d.bezierCurveTo(-48, -66, 48, -66, 47, -8); d.bezierCurveTo(48, 26, 28, 49, 5, 49); d.bezierCurveTo(-22, 49, -45, 28, -46, -8); }, g);
  // cheeks
  c.fillStyle = 'rgba(255,92,92,.26)'; oval(c, fx - 27, 22, 10, 7); c.fill(); oval(c, fx + 28, 22, 8, 7); c.fill();
  if (s.beard) { blob(c, d => { d.moveTo(-42, 8); d.bezierCurveTo(-40, 52, -14, 62, 8, 62); d.bezierCurveTo(32, 60, 46, 40, 45, 8); d.bezierCurveTo(38, 26, 26, 22, 10, 21); d.bezierCurveTo(-12, 22, -30, 26, -42, 8); }, s.beard, 2.6); }
  // eyes
  const [lx, ly] = F.look || [0, 0], shut = F.blink || m === 'laugh' || m === 'sleepy', big = m === 'shock' ? 1.22 : 1;
  for (const [x, r] of [[fx - 18, 1], [fx + 19, .92]]) {
    if (shut) { c.beginPath(); if (m === 'laugh' && !F.blink) c.arc(x, 7, 9, Math.PI * 1.12, Math.PI * 1.88); else c.arc(x, 0, 9, .3, Math.PI - .3); c.strokeStyle = '#2b1519'; c.lineWidth = 4; c.lineCap = 'round'; c.stroke(); } else {
      c.save(); oval(c, x, 2, 10.5 * r * big, 13 * big); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#2b1519'; c.lineWidth = 2.2; c.stroke(); c.clip();
      const q = big > 1 ? .72 : 1, ex = x + 1.5 + lx * 4.5, ey = 3 + ly * 5; oval(c, ex, ey, 7.6 * r * q, 9.4 * q); c.fillStyle = s.eye || '#3a2016'; c.fill(); oval(c, ex, ey, 4.4 * q, 5.8 * q); c.fillStyle = '#140a0a'; c.fill();
      c.fillStyle = '#fff'; oval(c, ex + 2.6, ey - 4, 2.9, 3.2); c.fill(); oval(c, ex - 2.6, ey + 3.4, 1.4, 1.4); c.fill(); c.restore();
      if (s.lash) { c.beginPath(); c.moveTo(x - 10, -4); c.lineTo(x - 15, -9); c.moveTo(x - 6, -9); c.lineTo(x - 9, -15); c.strokeStyle = '#2b1519'; c.lineWidth = 2.6; c.lineCap = 'round'; c.stroke(); }
    }
  }
  const [by, tilt] = BROW[m] || BROW.happy; c.strokeStyle = s.brow || h; c.lineWidth = 4.4; c.lineCap = 'round';
  for (const k of [-1, 1]) { const x = fx + (k < 0 ? -18 : 19), a = k * tilt * .42; c.beginPath(); c.moveTo(x - 9, -18 + by + (k < 0 ? -a : a) * -1 * k * 0 + (k < 0 ? -tilt * .4 : tilt * .4)); c.quadraticCurveTo(x, -23 + by, x + 9, -18 + by + (k < 0 ? tilt * .4 : -tilt * .4)); c.stroke(); }
  // nose
  c.beginPath(); c.moveTo(fx + 3, 10); c.quadraticCurveTo(fx + 10, 17, fx + 1, 18); c.strokeStyle = shade(hex(skin), -.38); c.lineWidth = 3; c.stroke();
  mouth(c, m, F.mouth || 0, fx + 2, 30);
  if (s.moustache) P(d => { d.moveTo(fx + 2, 21); d.bezierCurveTo(fx - 12, 18, fx - 24, 24, fx - 28, 32); d.bezierCurveTo(fx - 16, 31, fx - 6, 30, fx + 2, 26); d.bezierCurveTo(fx + 10, 30, fx + 20, 31, fx + 31, 32); d.bezierCurveTo(fx + 26, 22, fx + 14, 18, fx + 2, 21); }, 1.6);
  if (s.bindi) { oval(c, fx, -20, 3.6, 3.6); c.fillStyle = '#e0243a'; c.fill(); }
  if (m === 'cry' || F.tears) { c.fillStyle = '#6fd0ff'; for (const x of [fx - 20, fx + 21]) { const k = ((F.t || 0) * 1.3 + x * .1) % 1; oval(c, x, 16 + k * 26, 3.6, 5.4); c.fill(); } }
  hairFront(c, s, P);
  if (s.glasses) { c.strokeStyle = s.glasses; c.lineWidth = 3.4; for (const x of [fx - 18, fx + 19]) { oval(c, x, 3, 15.5, 15); c.fillStyle = 'rgba(255,255,255,.16)'; c.fill(); c.stroke(); } c.beginPath(); c.moveTo(fx - 3, 2); c.lineTo(fx + 4, 2); c.moveTo(fx - 33, 1); c.lineTo(-44, 0); c.stroke(); }
}
function mouth(c, m, o, x, y) {
  c.lineCap = 'round'; c.strokeStyle = '#5c1620'; c.lineWidth = 3.4;
  const sad = ['sad', 'worry', 'cry'].includes(m), W = m === 'laugh' ? 17 : m === 'shock' ? 9 : 13;
  if (m === 'laugh' && o < .25) o = .55; if (m === 'shock' && o < .4) o = .62; if (m === 'cry' && o < .3) o = .45;
  if (o > .12) {
    const hgt = 4 + 15 * o, up = sad ? -3 : 3; c.beginPath(); c.moveTo(x - W, y - up); c.quadraticCurveTo(x, y - up + (sad ? -7 : 4), x + W, y - up); c.bezierCurveTo(x + W * .9, y + hgt, x - W * .9, y + hgt, x - W, y - up); c.closePath(); c.fillStyle = '#7a1626'; c.fill();
    c.save(); c.clip(); c.fillStyle = '#fff'; c.fillRect(x - W, y - 9, W * 2, 9.5); c.fillStyle = '#ff7d7d'; oval(c, x, y + hgt * .85, W * .7, hgt * .42); c.fill(); c.restore(); c.stroke();
  } else { c.beginPath(); if (sad) { c.moveTo(x - 10, y + 5); c.quadraticCurveTo(x, y - 4, x + 10, y + 5); } else if (m === 'angry' || m === 'brave') { c.moveTo(x - 10, y + 2); c.quadraticCurveTo(x, y + (m === 'brave' ? 5 : -2), x + 10, y); } else if (m === 'calm') { c.moveTo(x - 9, y); c.quadraticCurveTo(x, y + 5, x + 9, y); } else { c.moveTo(x - 13, y - 3); c.quadraticCurveTo(x, y + 12, x + 14, y - 4); } c.stroke(); }
}
function hairFront(c, s, P) {
  const cap = (d, low = -6) => { d.moveTo(-50, low + 8); d.bezierCurveTo(-60, -74, 58, -76, 50, low); };
  switch (s.hair) {
    case 'side': P(d => { cap(d); d.bezierCurveTo(46, -22, 40, -28, 30, -32); d.bezierCurveTo(8, -22, -20, -24, -34, -34); d.bezierCurveTo(-42, -20, -44, -8, -50, 2); }); break;
    case 'spiky': P(d => { d.moveTo(-50, 2); d.bezierCurveTo(-58, -30, -50, -46, -44, -50); d.lineTo(-48, -66); d.lineTo(-28, -60); d.lineTo(-20, -78); d.lineTo(-4, -64); d.lineTo(12, -78); d.lineTo(20, -60); d.lineTo(40, -64); d.lineTo(38, -46); d.bezierCurveTo(50, -36, 52, -20, 50, -6); d.lineTo(42, -26); d.lineTo(30, -16); d.lineTo(20, -30); d.lineTo(6, -18); d.lineTo(-6, -32); d.lineTo(-20, -18); d.lineTo(-32, -30); d.bezierCurveTo(-42, -18, -44, -8, -50, 2); }); break;
    case 'curly': for (const [x, y, r] of [[-44, -14, 14], [-42, -34, 16], [-26, -48, 17], [-4, -55, 18], [18, -51, 17], [36, -38, 16], [46, -18, 12]]) P(d => d.ellipse(x, y, r, r, 0, 0, TAU)); P(d => { d.moveTo(-46, -12); d.bezierCurveTo(-40, -58, 40, -62, 46, -18); d.bezierCurveTo(24, -36, -20, -38, -46, -12); }, 0); break;
    case 'plaits': case 'braid': case 'pony': P(d => { cap(d); d.bezierCurveTo(44, -24, 24, -38, 8, -44); d.bezierCurveTo(-14, -34, -38, -28, -50, 2); }); if (s.hair === 'pony') blob(c, d => d.ellipse(-36, -34, 8, 11, .5, 0, TAU), s.ribbon || '#ff4f6d', 2.4); break;
    case 'bob': case 'long': P(d => { cap(d, 6); d.bezierCurveTo(48, -12, 46, -20, 42, -24); d.quadraticCurveTo(0, -16, -34, -24); d.bezierCurveTo(-44, -12, -46, 6, -50, 22); }); if (s.band) { c.beginPath(); c.moveTo(-49, -22); c.bezierCurveTo(-40, -66, 38, -68, 49, -26); c.strokeStyle = INK; c.lineWidth = 12; c.stroke(); c.strokeStyle = s.band; c.lineWidth = 8; c.stroke(); } break;
    case 'bun': P(d => { cap(d); d.bezierCurveTo(40, -30, 18, -42, 6, -44); d.bezierCurveTo(-14, -38, -40, -26, -50, 2); }); break;
    case 'bald': P(d => { d.moveTo(-50, 14); d.bezierCurveTo(-60, -10, -52, -26, -44, -30); d.bezierCurveTo(-40, -14, -42, 4, -50, 14); }); break;
    case 'patka': P(d => { cap(d, -8); d.bezierCurveTo(30, -34, -26, -36, -50, 0); }, 3.2); { const col = s.cloth || '#ff8a1f'; blob(c, d => { cap(d, -10); d.bezierCurveTo(28, -34, -26, -36, -50, -2); }, col); blob(c, d => d.ellipse(2, -61, 13, 9, 0, 0, TAU), col); c.beginPath(); c.moveTo(-47, -8); c.quadraticCurveTo(0, -40, 48, -14); c.strokeStyle = shade(hex(col), -.25); c.lineWidth = 3; c.stroke(); } break;
    case 'turban': { const col = s.cloth || '#ff8a1f'; blob(c, d => { d.moveTo(-54, -8); d.bezierCurveTo(-76, -60, -30, -92, 6, -88); d.bezierCurveTo(50, -88, 72, -54, 53, -12); d.bezierCurveTo(28, -34, -26, -34, -54, -8); }, col); c.strokeStyle = shade(hex(col), -.24); c.lineWidth = 3.4; for (const k of [0, 14, 28]) { c.beginPath(); c.moveTo(-56 + k * .3, -16 - k); c.quadraticCurveTo(-4, -52 - k * .9, 55 - k * .2, -20 - k); c.stroke(); } break; }
    case 'topi': P(d => { cap(d); d.bezierCurveTo(44, -28, -36, -30, -50, 2); }); blob(c, d => { d.moveTo(-48, -26); d.bezierCurveTo(-46, -76, 44, -78, 48, -30); d.quadraticCurveTo(0, -46, -48, -26); }, s.cloth || '#fff'); break;
    case 'gandhi': P(d => { cap(d); d.bezierCurveTo(44, -24, -36, -26, -50, 2); }); blob(c, d => { d.moveTo(-52, -26); d.lineTo(-38, -66); d.quadraticCurveTo(8, -84, 58, -34); d.quadraticCurveTo(6, -46, -52, -26); }, '#fff'); break;
    case 'cap': P(d => { cap(d); d.bezierCurveTo(44, -24, -36, -26, -50, 2); }); { const col = s.cloth || '#2f7de1'; blob(c, d => { d.moveTo(-50, -22); d.bezierCurveTo(-50, -78, 48, -80, 49, -28); d.quadraticCurveTo(0, -42, -50, -22); }, col); blob(c, d => { d.moveTo(12, -36); d.quadraticCurveTo(66, -42, 76, -24); d.quadraticCurveTo(44, -28, 14, -26); d.closePath(); }, shade(hex(col), -.2)); } break;
    case 'police': P(d => { cap(d); d.bezierCurveTo(44, -24, -36, -26, -50, 2); }); blob(c, d => { d.moveTo(-50, -30); d.quadraticCurveTo(-66, -66, -30, -74); d.quadraticCurveTo(24, -84, 62, -60); d.quadraticCurveTo(58, -40, 48, -32); d.closePath(); }, s.cloth || '#fff'); blob(c, d => { d.moveTo(-50, -34); d.quadraticCurveTo(0, -48, 50, -36); d.lineTo(68, -22); d.quadraticCurveTo(20, -34, -48, -20); d.closePath(); }, '#23304f'); oval(c, 14, -54, 7, 7); c.fillStyle = '#ffc928'; c.fill(); break;
    case 'hijab': blob(c, d => { d.moveTo(-54, 6); d.bezierCurveTo(-66, -78, 62, -80, 54, 2); d.bezierCurveTo(56, 40, 40, 66, 6, 68); d.bezierCurveTo(-34, 66, -52, 44, -54, 6); d.closePath(); d.moveTo(-34, 0); d.bezierCurveTo(-34, 34, -14, 46, 8, 46); d.bezierCurveTo(32, 46, 46, 30, 46, 0); d.bezierCurveTo(44, -38, -30, -40, -34, 0); }, s.cloth || '#12a5a0', 2.6); break;
    default: P(d => { cap(d); d.bezierCurveTo(44, -20, 40, -30, 34, -34); d.bezierCurveTo(10, -26, -18, -28, -36, -30); d.bezierCurveTo(-44, -16, -44, -6, -50, 2); });
  }
}
