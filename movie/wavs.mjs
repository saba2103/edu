// Finds the recorded line for everything that is said, its length and how open the mouth is.
import fs from 'fs'; import { CAST } from './cast.mjs';
export const VDIR = process.env.VOICE_DIR || '/tmp/mv/voice', SR = 24000;
export const lineOf = b => { const v = CAST[b.who]?.voice; if (!v) throw new Error('no voice for ' + b.who); return [...v, b.say]; };
export function lines(film) { const out = []; for (const s of film.shots) { if (s.quiz) out.push(lineOf({ who: 'gullu', say: s.quiz[0] }), lineOf({ who: 'gullu', say: s.quiz[3] })); for (const b of s.beats || []) if (b.say) out.push(lineOf(b)); } return out; }
export function sound(film) {
  const kf = `${VDIR}/../${film.id}-keys.json`, keys = fs.existsSync(kf) ? JSON.parse(fs.readFileSync(kf)) : {}, mem = {};
  const get = b => { const k = keys[JSON.stringify(lineOf(b))]; if (!k) return null; return mem[k] ||= (() => { const f = fs.readFileSync(`${VDIR}/${k}.wav`), at = f.indexOf('data', 12, 'latin1') + 8, n = (f.length - at) >> 1, a = new Int16Array(n); for (let i = 0; i < n; i++) a[i] = f.readInt16LE(at + i * 2); const st = 1000, e = []; for (let i = 0; i < n; i += st) { let s = 0, m = 0; for (let j = i; j < Math.min(n, i + st); j += 3) { s += a[j] * a[j]; m++; } e.push(Math.min(1, Math.sqrt(s / m) / 7000)); } return { k, len: n / SR, e }; })(); };
  return { file: b => get(b)?.k, dur: b => get(b)?.len ?? b.say.length * .06 + .3, mouths: tl => { const L = tl.voice.map(v => ({ t: v.t, w: get(v) })); return T => { for (const l of L) if (l.w && T >= l.t && T < l.t + l.w.len) { const p = (T - l.t) * 24, i = Math.floor(p), a = l.w.e[i] || 0, b = l.w.e[i + 1] || 0; return a + (b - a) * (p - i); } return 0; }; } };
}
