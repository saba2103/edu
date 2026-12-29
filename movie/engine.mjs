// The film studio: works out the timing of a script and paints any moment of it.
import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas';
import { person, POSES, mix, ease, back, clamp, shade } from './people.mjs';
import { layersOf, SETS, PAD, TOP, cloud, pic, ell, circle, poly, rr, line, loadIcons } from './sets.mjs';
import './places.mjs';
import { CAST } from './cast.mjs'; import { PROPS, HOLD } from './props.mjs'; import { gullu } from '../app/js/art.js';
import './maths.mjs'; import { animal } from './animals.mjs';
export const FPS = 24, W = 1280, H = 720; const THINK = 5, INK = '#3b1f2b', S = Math.sin;
for (const w of [500, 700, 800]) for (const e of ['', 'ext']) GlobalFonts.registerFromPath(`${process.env.FONT_DIR || '/tmp'}/baloo${e}${w}.ttf`, `B${w}${e}`);
const font = (s, w = 800) => `${s}px B${w}, B${w}ext`;

// ---------- timing
const PACE = { walk: 175, run: 430, sneak: 90 };
/** dur(line) gives seconds of speech. Adds start times to a copy of the film. */
export function plan(film, dur) {
  let t = 0; const shots = [], voice = [], sfx = [], music = [];
  for (const src of film.shots) {
    const sh = { ...src, start: t, cues: [], cams: [], who: {}, beats: [] }; let u = src.lead ?? .35;
    if (src.quiz) {
      const [q, , , why] = src.quiz, d1 = dur({ who: 'gullu', say: q }), d2 = dur({ who: 'gullu', say: why });
      u = .7; sh.q = { a: u, d1, th: u + d1 + .2, rev: u + d1 + .2 + THINK, d2 }; voice.push({ t: t + u, who: 'gullu', say: q }, { t: t + sh.q.rev + .25, who: 'gullu', say: why });
      for (let i = 0; i < THINK; i++) sfx.push([t + sh.q.th + i, 'tick']); sfx.push([t + sh.q.rev, 'right']); sh.len = sh.q.rev + .25 + d2 + .6;
    } else {
      for (const [n, a] of Object.entries(src.cast || {})) { const [x, y = 660, f = 1, act = 'idle', mood = 'happy', more = {}] = a; sh.who[n] = { x, y, f, act, mood, ...more, cmds: [] }; }
      const run = (n, list, at, d) => { for (let c of [].concat(list)) { if (c.dur === 'talk') c = { ...c, dur: d }; if (!sh.who[n]) throw new Error(`${film.id}: ${n} is not in the shot`); sh.who[n].cmds.push({ ...c, t: at + (c.at || 0) }); } };
      if (src.cam) sh.cams.push({ t: 0, d: 0, v: src.cam });
      for (const b of src.beats || []) {
        const d = b.say ? dur(b) : 0, len = Math.max(b.d || 0, d), at = u + (b.wait || 0); const o = { ...b, t: at, dur: len, talk: d }; sh.beats.push(o);
        if (b.say) voice.push({ t: t + at, who: b.who, say: b.say });
        for (const [n, l] of Object.entries(b.do || {})) run(n, l, at, len);
        if (b.cam) sh.cams.push({ t: at, d: b.cam[3] ?? .9, v: b.cam });
        for (const [n, a = 0, g = 1] of b.sfx || []) sfx.push([t + at + a, n, g]);
        u = at + len + (b.gap ?? (b.say ? .22 : 0));
      }
      sh.len = u + (src.tail ?? .3);
      for (const [n, a = 0, g = 1] of src.sfx || []) sfx.push([t + a, n, g]);
    }
    for (const w of Object.values(sh.who)) w.cmds.sort((a, b) => a.t - b.t);
    if (src.music !== undefined) { if (music.length) music.at(-1).end = t; music.push({ t, mood: src.music }); }
    sh.amb = src.amb || SETS[src.set]?.amb; shots.push(sh); t += sh.len;
  }
  if (music.length) music.at(-1).end = t;
  return { film, shots, total: t, voice, sfx, music, amb: shots.map(s => [s.start, s.len, s.quiz ? '' : s.amb || 'birds']) };
}

// ---------- what an actor is doing at moment u of a shot
function actor(sh, n, u) {
  const w = sh.who[n]; let { x, y, f, act, mood } = w, at = -9, prev = null, hold = w.hold, holdf = w.holdf, look, hide = w.hide, z = w.z || 1, v = 1, rot = w.rot || 0;
  const set = (a, t) => { if (a !== act || a === 'throw' || a === 'jump') { prev = { act, at, v }; act = a; at = t; } };
  for (const c of w.cmds) {
    if (u < c.t) break;
    if (c.mood) mood = c.mood; if (c.f) f = c.f; if ('hold' in c) hold = c.hold; if ('holdf' in c) holdf = c.holdf; if (c.look) look = c.look; if ('hide' in c) hide = c.hide; if ('rot' in c) rot = c.rot; if (c.v) v = c.v;
    if (c.to !== undefined) {
      const [X, Y] = Array.isArray(c.to) ? c.to : [c.to, y], a = c.act || 'walk', d = c.dur || Math.max(.25, Math.hypot(X - x, Y - y) / (PACE[a] || 250)), k = clamp((u - c.t) / d), e = c.ease ? ease(k) : k;
      if (X !== x && !c.keep) f = X > x ? 1 : -1; if (k < 1) { set(a, c.t); x += (X - x) * e; y += (Y - y) * e; } else { x = X; y = Y; set(a, c.t); set(c.then || 'idle', c.t + d); if (c.turn) f = c.turn; }
    } else if (c.act) { set(c.act, c.t); if (c.dur && u > c.t + c.dur) set(c.then || 'idle', c.t + c.dur); }
  }
  return { n, w, x, y, f, act, at, prev, mood, hold, holdf, look, hide, v, rot, z: z * (1 + (y - 660) * .0011) };
}
const seedOf = n => [...n].reduce((a, c) => a * 7 + c.charCodeAt(0) & 1023, 3);
const poseAt = (a, t0, u, sd, v) => { const f = POSES[a] || POSES.idle; return ONE.has(a) ? f(Math.max(0, u - t0)) : f(u + (sd % 17) * .37, v); };
const ONE = new Set(['throw', 'jump', 'slide', 'place', 'bow', 'fall']);

function camAt(sh, u, pos) {
  const val = v => { if (typeof v[0] === 'string') { const a = pos(v[0]), hgt = v[4] ?? a.w.eye ?? ({ adult: 285, old: 262, small: 165 }[CAST[a.n]?.size] || (a.w.kind ? 110 : 196)); return [a.x + a.f * 26, a.y - hgt * a.z + (v[5] ? -30 : 46) / v[1], v[1]]; } return v; };
  let c = sh.cams.length ? val(sh.cams[0].v).slice(0, 3) : [1280, 400, 1];
  for (const k of sh.cams.slice(1)) { if (u < k.t) break; const to = val(k.v), e = k.d ? ease((u - k.t) / k.d) : 1; c = c.map((q, i) => q + (to[i] - q) * e); }
  const dr = sh.drift ?? .011; c = [c[0] + 5 * S(u * .5), c[1] + 3 * S(u * .7), c[2] * (1 + dr * Math.min(u, 9))];
  const sk = (sh.shake || []).reduce((a, [t, p = 12]) => { const q = u - at(sh, t); return q > 0 && q < .6 ? a + p * (1 - q / .6) : a; }, 0); if (sk) { c[0] += sk * S(u * 71); c[1] += sk * S(u * 83); }
  c[2] = Math.max(c[2], 1); const hw = 640 / c[2], hh = 360 / c[2]; c[1] = Math.min(c[1], 860 - hh); return c;
}
/** A moment inside a shot: a number, or the name of a beat with an offset, like ['throw', .8]. */
export function at(sh, t) { if (typeof t === 'number') return t; const [n, o = 0] = Array.isArray(t) ? t : [t]; const b = sh.beats.find(q => q.id === n); if (!b) throw new Error('no beat ' + n); return b.t + o; }

// ---------- Gullu the guide, kept as ready pictures
const G = {}; const MOU = 5, WAV = 9, TAI = 5;
export async function prepare(film) {
  const names = new Set(film.icons || []); for (const s of film.shots) { for (const p of SETS[s.set || 'field']?.icons || []) names.add(p); for (const p of s.icons || []) names.add(p); for (const b of s.beats || []) if (b.pic) names.add(b.pic); } await loadIcons([...names, 'glowing-star', 'dove', 'butterfly', 'party-popper']);
  const jobs = []; for (let m = 0; m < MOU; m++) for (let b = 0; b < 2; b++) for (let w = 0; w < WAV; w++) for (let t = 0; t < TAI; t++) if (b === 0 || t === 2) { const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="528" viewBox="-6 -8 240 264">${gullu({ mouth: m / (MOU - 1), blink: b, wave: w * 7 - 8, tail: (t - 2) * 2.6 })}</svg>`; jobs.push(loadImage(Buffer.from(svg)).then(i => { G[m + '' + b + w + t] = i; })); }
  await Promise.all(jobs);
}
export function drawGullu(c, x, y, s, t, mouth, wave = 0) { const b = t % 3.7 < .13 ? 1 : 0, w = Math.max(0, Math.min(WAV - 1, Math.round(((wave ? 24 + 24 * S(t * 7) : 6 * S(t * 2) + 4) + 8) / 7))), ta = b ? 2 : Math.round(2 + 2 * S(t * 1.8)); const i = G[Math.round(clamp(mouth) * (MOU - 1)) + '' + b + w + ta]; c.drawImage(i, x - 104 * s, y + (3 * S(t * 3) - 238) * s, 240 * s, 264 * s); }

// ---------- lettering
export function label(c, s, x, y, size, col = '#fff', o = {}) { c.save(); c.font = font(size, o.w || 800); c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; if (o.line !== 0) { c.strokeStyle = o.stroke || INK; c.lineWidth = o.line || size * .24; c.strokeText(s, x, y); } c.fillStyle = col; c.fillText(s, x, y); c.restore(); }
export function wrap(c, s, size, max, w = 700) { c.font = font(size, w); const out = []; let l = ''; for (const q of s.split(' ')) { if (l && c.measureText(l + ' ' + q).width > max) { out.push(l); l = q; } else l = l ? l + ' ' + q : q; } out.push(l); if (out.length === 2 && c.measureText(out[1]).width < max * .25) { const a = s.split(' '), m = s.length / 2; let i = 0, n = 0; while (n + a[i].length < m) n += a[i++].length + 1; return [a.slice(0, i + 1).join(' '), a.slice(i + 1).join(' ')]; } return out; }
const NAMECOL = ['#ffd84a', '#8fe3ff', '#ffb3cd', '#a8f0a0', '#ffbd7a', '#d5bfff'];
function caption(c, b, name) {
  const L = wrap(c, b.say, 33, 1040), h = L.length * 41 + 18; c.save(); c.globalAlpha = .62; const w = Math.max(...L.map(q => c.measureText(q).width)) + 56; rr(c, 640 - w / 2, 702 - h, w, h, 20, '#24121b'); c.restore();
  if (name) { c.font = font(24, 800); const nw = c.measureText(name).width + 30; rr(c, 640 - w / 2 + 14, 702 - h - 24, nw, 34, 17, NAMECOL[seedOf(name) % 6]); label(c, name, 640 - w / 2 + 14 + nw / 2, 702 - h - 6, 24, INK, { line: 0 }); }
  L.forEach((q, i) => label(c, q, 640, 702 - h + 31 + i * 41, 33, '#fff', { w: 700, line: 0 }));
}
function card(c, q, u, left) { const [a, b, ic] = q, k = back(u / .4) * ease(left / .25); if (k <= 0) return; c.save(); c.translate(640, 104); c.scale(k, k); c.rotate(-.012); c.font = font(54); const wa = c.measureText(a).width; c.font = font(31, 700); const w = Math.max(wa, b ? c.measureText(b).width : 0) + (ic ? 190 : 90); rr(c, -w / 2 + 5, -62, w, b ? 134 : 104, 30, 'rgba(59,31,43,.35)'); rr(c, -w / 2, -70, w, b ? 134 : 104, 30, '#fff6df'); rr(c, -w / 2 + 7, -63, w - 14, b ? 120 : 90, 24, '#ff6b4a'); const X = ic ? 50 : 0; if (ic) pic(c, ic, -w / 2 + 72, -3, 100); label(c, a, X, b ? -26 : -16, 54, '#fff', { line: 9 }); if (b) label(c, b, X, 29, 31, '#fff6df', { line: 0, w: 700 }); c.restore(); }
const HU = ['#ff6b4a', '#12a5a0', '#ffc928', '#2f7de1', '#ff8fb1', '#4fb84a', '#7a4fc9'];
export function confetti(c, u, n = 70) { for (let i = 0; i < n; i++) { const y = -60 + u * (170 + i * 37 % 190) - (i * 53) % 420; if (y > 730 || y < -20) continue; const x = (i * 211) % 1260 + 10 + 24 * S(u * 3 + i); c.save(); c.translate(x, y); c.rotate(u * 4 + i); c.scale(1, S(u * 7 + i)); c.fillStyle = HU[i % 7]; c.fillRect(-9, -6, 18, 12); c.restore(); } }

// ---------- painting
const vig = createCanvas(W, H); { const c = vig.getContext('2d'), g = c.createRadialGradient(640, 330, 380, 640, 360, 800); g.addColorStop(0, 'rgba(40,10,30,0)'); g.addColorStop(1, 'rgba(40,10,30,.2)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
const cl = createCanvas(420, 170); cloud(cl.getContext('2d'), 190, 100, 1.6);
const LIGHT = { golden: ['#ffb45e', 'soft-light', .55], dusk: ['#ff7a6b', 'multiply', .3], night: ['#2a3a8c', 'multiply', .62], dim: ['#4a4a7a', 'multiply', .35], rain: ['#7f94a8', 'multiply', .45], morning: ['#ffe2a0', 'soft-light', .45], memory: ['#e0b070', 'color', .5] };

function world(c, sh, u, mouths, T) {
  const L = layersOf(sh.set), memo = {}, pos = n => memo[n] ||= actor(sh, n, u), [cx, cy, z] = camAt(sh, u, n => pos(n));
  const put = d => { const q = 1 + (z - 1) * (.35 + .65 * d); c.setTransform(q, 0, 0, q, 640 - ((cx - 1280) * d + 1280) * q, 360 - ((cy - 360) * d + 360) * q); };
  const env = { u, pos, sh, at: t => at(sh, t), T, cam: [cx, cy, z], label, S };
  c.imageSmoothingQuality = 'medium';
  let clouds = SETS[sh.set].clouds === 0; const soft = z > 1.55 && !sh.sharp;
  for (const l of L.back) {
    if (!clouds && l.d > .1) { clouds = true; put(.09); for (let i = 0; i < 5; i++) c.drawImage(cl, (i * 640 + T * 9) % 3100 - 400, 10 + (i * 97) % 190, 420 * (.7 + i % 3 * .2), 170 * (.7 + i % 3 * .2)); }
    put(l.d); if (soft && l.d < .95) { l.blur ||= (() => { const b = createCanvas(l.cv.width / 2, l.cv.height / 2), q = b.getContext('2d'); q.filter = 'blur(2.6px)'; q.drawImage(l.cv, 0, 0, b.width, b.height); return b; })(); c.drawImage(l.blur, -PAD, -TOP, l.cv.width, l.cv.height); } else c.drawImage(l.cv, -PAD, -TOP);
    if (sh.mid && l.d > .6 && l.d < .95) PROPS[sh.mid[0]](c, env, sh.mid[1]);
  }
  put(1); SETS[sh.set].live?.(c, env); for (const p of sh.under || []) PROPS[p[0]](c, env, p[1]);
  const speaking = sh.beats.find(b => b.say && u >= b.t && u < b.t + b.talk), sp = speaking && sh.who[speaking.who] && pos(speaking.who);
  const list = Object.keys(sh.who).map(pos).filter(a => !a.hide), things = (sh.props || []).map(p => ({ y: p[2] ?? 660, p })); let sun = SETS[sh.set].indoor ? .16 : .24;
  for (const a of [...list, ...things].sort((a, b) => a.y - b.y)) {
    if (a.p) { PROPS[a.p[0]](c, env, a.p[1]); continue; }
    const sd = seedOf(a.n), talk = sp?.n === a.n, act = talk && a.act === 'idle' ? 'talk' : a.act;
    let P = poseAt(act, a.at, u, sd, a.v); if (a.prev && u - a.at < .17) P = mix(poseAt(a.prev.act, a.prev.at, u, sd, a.prev.v), P, ease((u - a.at) / .17));
    if (talk && a.act === 'idle' && u - speaking.t < .2) P = mix(poseAt('idle', 0, u, sd, 1), P, (u - speaking.t) / .2);
    const mouth = talk ? mouths(T) : 0, lk = a.look || (sp && !talk ? [Math.sign((sp.x - a.x) * a.f) * .9, clamp((sp.y - a.y) / 160, -.5, .5)] : [.25, 0]);
    c.save(); c.translate(a.x, a.y); const k = a.z; if (!a.w.noshadow) ell(c, 6, 3, 58 * k * (1 - P.y / 260), 11 * k * (1 - P.y / 260), `rgba(50,20,30,${sun})`); c.scale(k * a.f, k); if (a.rot) c.rotate(a.rot);
    if (a.w.kind) animal(c, a.w.kind, act, u + sd % 9 * .3, { bell: a.w.bell, col: a.w.col, load: a.w.load, mouth, mood: a.mood, blink: (T + sd * .13) % 4.1 < .12, f: a.f }); else if (a.n === 'gullu') { c.scale(a.f, 1); drawGullu(c, 0, 0, (a.w.size || 1), T, mouth, act === 'wave' || act === 'cheer'); }
    else { const spec = CAST[a.w.as || a.n]; if (!spec) throw new Error('no character ' + a.n); person(c, spec, P, { mood: a.mood, mouth, blink: a.w.shut || (T + sd * .17) % 3.9 < .12, look: lk, t: u, tears: a.mood === 'cry', hold: grip(a.hold), holdf: grip(a.holdf) }); }
    c.restore();
  }
  for (const p of sh.over || []) PROPS[p[0]](c, env, p[1]);
  if (L.front && z < 1.5 && !sh.nofront) { put(1.18); c.drawImage(L.front, -PAD, -TOP); }
  c.setTransform(1, 0, 0, 1, 0, 0);
  const li = LIGHT[sh.light]; if (li) { c.save(); c.globalCompositeOperation = li[1]; c.globalAlpha = li[2]; c.fillStyle = li[0]; c.fillRect(0, 0, W, H); c.restore(); }
  for (const p of sh.screen || []) PROPS[p[0]](c, env, p[1]);
  return speaking;
}

function quiz(c, sh, u, T, mouths) {
  const { quiz: [q, opts, ans], q: Q } = sh; c.save(); c.filter = 'blur(6px)'; const L = layersOf(sh.set || 'field'); for (const l of L.back) c.drawImage(l.cv, 900 + PAD - 640 + T % 50, TOP - 0, W, H, -10, -10, W + 20, H + 20); c.restore(); c.fillStyle = 'rgba(255,225,150,.34)'; c.fillRect(0, 0, W, H);
  const rev = u >= Q.rev, ql = wrap(c, q, 45, 830, 800), h = ql.length * 54 + 48, k = back(u / .45);
  c.save(); c.translate(780, 62 + h / 2); c.scale(k, k); rr(c, -460, -h / 2 + 8, 920, h, 34, 'rgba(59,31,43,.3)'); rr(c, -460, -h / 2, 920, h, 34, '#fffaf0'); ql.forEach((s, i) => label(c, s, 0, -h / 2 + 52 + i * 54, 45, INK, { line: 0 })); c.restore();
  opts.forEach((o, j) => { const ok = rev && j === ans, no = rev && !ok, y = 118 + h + 60 + j * 108, kk = back((u - .55 - j * .2) / .4) * (ok ? 1.06 + .025 * S(u * 8) : 1); if (kk <= 0) return; c.save(); c.globalAlpha = no ? .4 : 1; c.translate(780, y); c.scale(kk, kk); rr(c, -340, -36, 680, 86, 43, 'rgba(59,31,43,.3)'); rr(c, -340, -43, 680, 86, 43, ok ? '#4fb84a' : ['#2f7de1', '#ff6b4a', '#7a4fc9'][j]); label(c, o, 0, 1, Math.min(44, 1160 / Math.max(8, o.length) + 8), '#fff', { line: 0 }); if (ok) pic(c, 'glowing-star', 318, -24, 96, u); c.restore(); });
  drawGullu(c, 190, 600, 1.45, T, mouths(T), rev);
  if (!rev && u > Q.th) { const th = (u - Q.th) / THINK; circle(c, 180, 128, 66, '#fff'); c.beginPath(); c.moveTo(180, 128); c.arc(180, 128, 57, -Math.PI / 2 + th * Math.PI * 2, Math.PI * 1.5); c.fillStyle = '#ffc928'; c.fill(); label(c, String(Math.ceil(THINK * (1 - th))), 180, 132, 62, INK, { line: 0 }); label(c, 'Think!', 180, 218, 36, '#fff'); }
  if (rev) { confetti(c, (u - Q.rev) * 1.3 + .8); if (u > Q.rev + .25) caption(c, { say: sh.quiz[3] }, 'Gullu'); }
}

export function paint(c, tl, T, mouths) {
  let i = tl.shots.findIndex(s => T < s.start + s.len); if (i < 0) i = tl.shots.length - 1; const sh = tl.shots[i], u = T - sh.start;
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
  if (sh.quiz) quiz(c, sh, u, T, mouths); else {
    const sp = world(c, sh, u, mouths, T); c.drawImage(vig, 0, 0);
    if (sh.title) { const [a, b] = sh.title, t0 = at(sh, sh.titleAt || 0), left = (sh.titleTo ? at(sh, sh.titleTo) : sh.len) - u, k = back((u - t0) / .6) * ease(left / .3); if (k > 0) { c.save(); c.translate(640, 178); c.scale(k, k); c.font = font(100); let sz = Math.min(100, 100 * 1120 / c.measureText(b).width); label(c, b, 4, 8, sz, INK, { line: 30, stroke: INK }); label(c, b, 0, 0, sz, '#ffd84a', { line: 22 }); c.font = font(34); const w = c.measureText(a).width + 50; c.translate(0, -92); rr(c, -w / 2, -26, w, 52, 26, '#ff6b4a'); label(c, a, 0, 2, 34, '#fff', { line: 0 }); c.restore(); } }
    for (const b of sh.beats) if (b.card && u >= b.t + (b.cardAt || 0) && u < b.t + b.dur + (b.hold || .2)) card(c, b.card, u - b.t - (b.cardAt || 0), b.t + b.dur + (b.hold || .2) - u);
    if (sp) caption(c, sp, sh.who[sp.who]?.name ?? NAMES[sp.who] ?? (CAST[sp.who]?.name || (sp.who === 'narrator' ? '' : sp.who[0].toUpperCase() + sp.who.slice(1))));
    if (sh.party !== undefined) { const p = u - at(sh, sh.party); if (p > 0) confetti(c, p, 90); }
  }
  // changes of scene
  const nx = tl.shots[i + 1], tr = sh.trans || (i === 0 ? 'fade' : ''), iris = (k, x = 640, y = 360) => { c.save(); c.beginPath(); c.rect(0, 0, W, H); const R = Math.max(0, k) * 760; c.moveTo(x + R, y); c.arc(x, y, R, 0, Math.PI * 2, true); c.closePath(); c.fillStyle = '#ffc928'; c.fill('evenodd'); c.restore(); }, fade = k => { c.fillStyle = `rgba(20,8,16,${1 - k})`; c.fillRect(0, 0, W, H); };
  if (tr && u < .4) (tr === 'iris' ? iris : fade)(ease(u / .4)); const left = sh.start + sh.len - T, tn = nx ? nx.trans : 'fade'; if (tn && left < .35) (tn === 'iris' ? iris : fade)(ease(left / .35));
}
const grip = n => n && (HOLD[n] || (c => pic(c, n, 8, 4, 58)));
const NAMES = { gullu: 'Gullu', prakashkurta: 'Prakash' };
