// Turns a screenplay written as plain text into a film. The camera, small gestures and footsteps are filled in when the text leaves them out.
//   == set light trans music key=val        a new shot          title: English 1 | Name
//   + name x[,y] < act mood key=val         who is in it ( < looks left )
//   *[u|o|s|m] prop y {options}             things: sorted by y, under, over, on the screen, in the middle distance
//   name (act mood; other: act mood >x @.5 ~then; cam name 1.8; card Word | meaning | icon; sfx pop@.2; #id): Words to say.
//   - (d 2; ...)                            a moment without words
//   ? question | a | *b | c | why           a quiz
import { POSES } from './people.mjs'; import { CAST } from './cast.mjs'; import { HOLD, ICONPROPS } from './props.mjs'; import './maths.mjs';
const MOODS = new Set(['happy', 'calm', 'sad', 'worry', 'angry', 'shock', 'laugh', 'brave', 'sly', 'sleepy', 'proud', 'cry']), LIGHTS = new Set(['golden', 'dusk', 'night', 'dim', 'rain', 'morning', 'memory']), MUSIC = new Set(['morning', 'play', 'quiz', 'march', 'tense', 'chase', 'win', 'warm', 'sad', 'night', 'wonder', 'market', 'sneaky', 'silly']);
const ACTS = new Set([...Object.keys(POSES), 'eat', 'still', 'sick', 'fly', 'jump']);
const js = s => { try { return new Function(`return (${s})`)(); } catch (e) { throw new Error(`${e.message} in ${s}`); } }, num = s => s.split(',').map(Number);
const EYE = { goat: 120, stag: 220, deer: 170, elephant: 210, tiger: 150, leopard: 130, dog: 95, cat: 80, cow: 150, yak: 150, camel: 250, giraffe: 330, horse: 210, rabbit: 70, kangaroo: 150, frog: 50, bee: 50, ant: 35, bird: 55, butterfly: 75, fish: 35, turtle: 40, cube: 90, cuboid: 75, cylinder: 95, cone: 90, sphere: 85, pyramid: 75, prism: 70 };

import { hasPic } from './sets.mjs';

export default function play(id, text) {
  const film = { id, shots: [], icons: [] }; let sh, ln = 0; const need = n => film.icons.push(n);
  const fail = m => { throw new Error(`${id}, line ${ln}: ${m}`); };
  const doing = s => s.split(/,\s+/).map(part => { const o = {}; for (const w of part.trim().split(/\s+/).filter(Boolean)) {
    if (MOODS.has(w)) { o.mood = w; if (POSES[w] && !o.act && !o.to) o.act = w; } else if (ACTS.has(w)) o.act = w; else if (w[0] === '>') { const q = num(w.slice(1)); o.to = q.length > 1 ? q : q[0]; } else if (w[0] === '@') o.at = +w.slice(1); else if (w[0] === '~') { const q = w.slice(1); if (ACTS.has(q)) o.then = q; else if (MOODS.has(q)) o.mood = q; else fail('unknown action ' + w); } else if (w[0] === '+') o.dur = +w.slice(1); else if (w === 'left') o.f = -1; else if (w === 'right') o.f = 1; else if (w === 'hide') o.hide = 1; else if (w === 'show') o.hide = 0; else if (w === 'ease') o.ease = 1; else if (w === 'keep') o.keep = 1;
    else if (w.startsWith('hold=')) { o.hold = w.slice(5) || null; if (o.hold && !HOLD[o.hold]) need(o.hold); } else if (w.startsWith('look=')) o.look = [+w.slice(5), 0]; else if (w.startsWith('turn=')) o.turn = +w.slice(5); else if (w.startsWith('rot=')) o.rot = +w.slice(4); else fail('unknown direction ' + w); } return o; });
  const isDoing = s => { try { doing(s); return true; } catch { return false; } };
  const errs = [], read = raw => {
    const l = raw.trim(); if (!l || l.startsWith('//')) return;
    if (l.startsWith('==')) { const [set, ...ws] = l.slice(2).trim().split(/\s+/); sh = { set, cast: {}, beats: [], under: [], over: [], props: [], screen: [], shake: [] }; for (const w of ws) { if (LIGHTS.has(w)) sh.light = w; else if (MUSIC.has(w)) sh.music = w; else if (w === 'fade' || w === 'iris') sh.trans = w; else if (w === 'still') sh.still = 1; else if (w.includes('=')) { const [k, v] = w.split('='); sh[k] = k === 'cam' ? v.split(',').map(q => isNaN(q) ? q : +q) : k === 'amb' ? v : k === 'fit' ? num(v) : isNaN(v) ? v : +v; } else fail('unknown word ' + w); } film.shots.push(sh); return; }
    if (l.startsWith('?')) { const [q, ...r] = l.slice(1).split('|').map(s => s.trim()), why = r.pop(), ans = r.findIndex(s => s[0] === '*'); if (ans < 0 || r.length !== 3) fail('quiz needs three answers and one star'); film.shots.push({ set: sh?.set || 'field', quiz: [q, r.map(s => s.replace(/^\*/, '')), ans, why], trans: 'iris', music: 'quiz' }); return; }
    if (l.startsWith('title:')) { const [a, b] = l.slice(6).split('|').map(s => s.trim()); sh.title = [a, b]; sh.titleAt = .7; return; }
    if (l[0] === '+') { const [n, pos, ...ws] = l.slice(1).trim().split(/\s+/), [x, y] = num(pos), m = {}; let f = 1, act = 'idle', mood = 'happy'; if (CAST[n]?.kind) m.kind = CAST[n].kind; if (CAST[n]?.z) m.z = CAST[n].z; for (const w of ws) { if (w === '<') f = -1; else if (w === '>') f = 1; else if (MOODS.has(w)) { mood = w; if (POSES[w] && act === 'idle' && !ws.includes('idle')) act = w; } else if (ACTS.has(w)) act = w; else if (w === 'hide') m.hide = 1; else if (w.includes('=')) { const [k, v] = w.split('='); m[k] = isNaN(v) || v === '' ? v : +v; if (k === 'hold' && !HOLD[v]) need(v); } else fail('unknown word ' + w); } if (m.kind) m.eye = EYE[m.kind]; if (!CAST[m.as || n] && !m.kind) fail('no character ' + n); if (isNaN(x)) fail('bad place ' + pos); sh.cast[n] = [x, y ?? 668, f, act, mood, m]; return; }
    if (l[0] === '*') { const m = l.match(/^\*([uosm]?)\s+(\w+)\s*(-?\d+)?\s*(\{.*\})?$/); if (!m) fail('bad prop ' + l); const o = m[4] ? js(m[4]) : {}; (m[2] === 'bars' ? o.rows : []).forEach(r => r[4] && need(r[4])); (m[2] === 'balance' ? o.load : []).forEach(r => /^[a-z-]+$/.test(r[3] || '') && need(r[3])); (m[2] === 'board' ? o.rows : []).forEach(r => r[3] && need(r[3])); for (const k of ICONPROPS[m[2]] || []) [].concat(o[k] ?? []).flat(9).forEach(q => typeof q === 'string' && /^[a-z0-9-]+$/.test(q) && q.length > 2 && hasPic(q) && need(q)); const e = [m[2], o, m[3] ? +m[3] : undefined]; if (m[1] === 'u') sh.under.push(e); else if (m[1] === 'o') sh.over.push(e); else if (m[1] === 's') sh.screen.push(e); else if (m[1] === 'm') sh.mid = e; else sh.props.push(e); return; }
    const m = l.match(/^([\w-]+)\s*(?:\((.*?)\))?\s*(?::\s*(.*))?$/); if (!m) fail('cannot read: ' + l);
    const b = { do: {}, sfx: [] }, who = m[1]; if (who !== '-') { if (!m[3]) fail('no words'); if (!CAST[who]) fail('no character ' + who); b.who = who; b.say = m[3]; }
    for (let q of (m[2] || '').split(/;/)) { q = q.trim(); if (!q) continue; let r;
      if (q[0] === '#') b.id = q.slice(1); else if (r = q.match(/^cam (.*)$/)) { const v = r[1].trim().split(/[\s,]+/).map(z => isNaN(z) ? z : +z); b.cam = v[0] === 'wide' ? ['wide', v[1]] : typeof v[0] === 'string' ? [v[0], v[1] || 1.7, v[2] || 0, v[2] ?? 0] : [v[0], v[1], v[2], v[3] ?? .9]; }
      else if (r = q.match(/^card (.*)$/)) { b.card = r[1].split('|').map(s => s.trim()); if (b.card[2]) need(b.card[2]); b.hold ??= .35; } else if (r = q.match(/^sfx (.*)$/)) for (const s of r[1].split(',')) { const [, n, a, g] = s.trim().match(/^(\w+)(?:@([\d.]+))?(?:\*([\d.]+))?$/) || fail('bad sound ' + s); b.sfx.push([n, +(a || 0), +(g || 1)]); }
      else if (r = q.match(/^(d|wait|gap|hold|cardAt) ([\d.]+)$/)) b[r[1]] = +r[2]; else if (r = q.match(/^shake ?(\d*)$/)) b.shake = +(r[1] || 12); else if (r = q.match(/^([\w]+): ?(.*)$/)) { if (!sh.cast[r[1]]) fail(r[1] + ' is not in the shot'); b.do[r[1]] = doing(r[2]); } else { if (!sh.cast[who]) fail(who + ' is not in the shot'); b.do[who] = doing(q); } }
    if (b.shake) { b.id ||= 'q' + ln; sh.shake.push([b.id, b.shake]); } sh.beats.push(b);
  };
  for (const r of text.split('\n')) { ln++; try { read(r); } catch (e) { errs.push(e.message); } } if (errs.length) throw new Error('\n' + errs.join('\n'));
  film.shots.forEach(s => s.quiz || direct(s)); return film;
}
let turn = 0;
function direct(sh) {
  const big = n => ['adult', 'old'].includes(CAST[sh.cast[n][5].as || n]?.size) || ['stag', 'elephant', 'giraffe', 'camel', 'horse'].includes(sh.cast[n][5].kind); const at = {}; for (const [n, [x, y, , , , m]] of Object.entries(sh.cast)) at[n] = { x, y, hide: m.hide, act: sh.cast[n][3], wide: m.kind ? 90 : 0 };
  const fit = (z, card) => { const bd = sh.under.some(q => q[0] === 'chalk'); const v = Object.values(at).filter(a => !a.hide && a.x > 200 && a.x < 2360); let a = v.map(q => q.x - q.wide), b = v.map(q => q.x + q.wide); if (sh.fit) { a.push(sh.fit[0]); b.push(sh.fit[1]); } if (!a.length) return [1280, 420, 1.1]; const lo = Math.min(...a), hi = Math.max(...b), Y = Math.max(...v.map(q => q.y), 640); const k = z || Math.max(1, Math.min(bd ? 1.12 : 9, sh.zmax || (sh.title && !sh.wide1 ? 1.12 : Object.keys(at).some(q => !at[q].hide && big(q)) ? (card ? 1.14 : 1.28) : 1.5), 1150 / (hi - lo + 330))); return [(lo + hi) / 2, bd ? 418 : Y - (card ? 262 : 245) / k, k]; };
  const near0 = (vis, sp) => vis.filter(q => q !== sp).sort((p, q) => Math.abs(at[p].x - at[sp].x) - Math.abs(at[q].x - at[sp].x))[0];
  let prev, n = 0;
  sh.beats.forEach((b, i) => {
    for (const [q, l] of Object.entries(b.do)) for (const c of l) { const a = at[q]; if (c.to !== undefined) { if (Array.isArray(c.to)) [a.x, a.y] = c.to; else a.x = c.to; if ((!c.act || c.act === 'run' || c.act === 'walk') && !sh.cast[q][5].kind) b.sfx.push(['steps', c.at || 0, .4]); } if ('hide' in c) a.hide = c.hide; if (c.act) a.act = c.then || (c.to !== undefined ? 'idle' : c.act); }
    if (i === 0 && !sh.cam) sh.cam = fit(b.cam?.[0] === 'wide' && b.cam[1], b.card);
    const sp = b.who && at[b.who] && !at[b.who].hide ? b.who : null, vis = Object.keys(at).filter(q => !at[q].hide);
    if (sp) { const l = b.do[sp] ||= []; if (!l.some(c => c.act) && at[sp].act === 'idle' && !sh.cast[sp][5].kind && /[!?]/.test(b.say)) l.push({ act: b.say.includes('?') ? 'offer' : ['explain', 'pointup', 'explain', 'talk'][turn++ % 4], dur: 'talk' });
      if (!sh.noface) for (const q of vis) if (q !== sp && at[q].act === 'idle' && !b.do[q] && Math.abs(at[q].x - at[sp].x) > 30) b.do[q] = [{ f: Math.sign(at[sp].x - at[q].x) }];
      const near = vis.filter(q => q !== sp).sort((p, q) => Math.abs(at[p].x - at[sp].x) - Math.abs(at[q].x - at[sp].x))[0]; if (near && !sh.noface && !l.some(c => c.f || c.to !== undefined) && Math.abs(at[near].x - at[sp].x) > 30) l.push({ f: Math.sign(at[near].x - at[sp].x) }); }
    if (b.id === 'z' && !b.cam && sh.party) b.cam = ['wide']; if (b.cam?.[0] === 'wide') b.cam = [...fit(b.cam[1], b.card), .8]; else if (!b.cam && !sh.still && i > 0) { const mv = Object.values(b.do).flat().some(c => c.to !== undefined);
      if (sp && sp !== prev && vis.length > 1 && !mv) { const tall = vis.some(q => big(q) && Math.abs(at[q].x - at[sp].x) < 330); b.cam = tall && !big(sp) ? [...fit(b.card ? 1.2 : 1.42, b.card).with(0, (at[sp].x * 2 + at[near0(vis, sp)].x) / 3), 0] : [sp, (b.card ? 1.32 : tall ? 1.46 : 1.6) + n++ % 2 * .1, 0, 0]; if (b.card && typeof b.cam[0] === 'string') b.cam[5] = 1; } else b.cam = [...fit(0, b.card), mv ? .9 : 1.2]; }
    prev = sp; if (i === 0) sh.wide1 = 1;
  });
  if (sh.title && sh.beats[1]) { sh.beats[1].id ||= 'b1'; sh.titleTo = [sh.beats[1].id, -.1]; }
}
