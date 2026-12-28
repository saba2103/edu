// Checks every practice question: shape, duplicate options, drawings, sprites and sums.
import english from '../app/data/english.js'; import evs from '../app/data/evs.js'; import maths from '../app/data/maths.js';
import { D } from '../app/js/draw.js'; import { ICONS } from '../app/js/icons.js'; import { iconKey } from '../app/js/art.js';
let bad = 0, n = 0; const say = (...a) => { bad++; console.log(...a); };
const calc = s => { const m = s.replace(/,/g, '').match(/^(?:.*: |.*?: )?(\d+) ([+\-×÷]) (\d+) = \?/); if (!m) return null; const [a, o, b] = [+m[1], m[2], +m[3]]; return { '+': a + b, '-': a - b, '×': a * b, '÷': a / b }[o]; };
for (const [name, set] of Object.entries({ english, evs, maths })) for (const [ch, list] of Object.entries(set)) for (const q of list) {
  n++; const [t, a, b, why, x] = q, id = `${name}-${ch} "${a}"`;
  if (!'mtnxoswu'.includes(t)) say(id, 'type', t);
  if (t === 'm') { if (b.length < 3 || new Set(b).size !== b.length) say(id, 'options'); if (!why) say(id, 'why'); }
  if (t === 't' && typeof b !== 'boolean') say(id, 'bool');
  if (t === 'n') { const c = calc(a); if (c !== null && String(c) !== b[0].replace(/,/g, '')) say(id, 'sum', c); }
  if (t === 'x' && (new Set(b.map(p => p[0])).size !== b.length || new Set(b.map(p => p[1])).size !== b.length)) say(id, 'pairs');
  if (t === 'u' && !/^[A-Z]+$/.test(b)) say(id, 'word');
  for (const m of (why || '').toString().replace(/,(?=\d)/g, '').matchAll(/(?<![\d+×÷-] ?)(\d+(?: [+\-×÷] \d+)+) = (\d+)/g)) { const v = m[1].split(' '); let r = +v[0]; for (let i = 1; i < v.length; i += 2) r = { '+': r + +v[i + 1], '-': r - v[i + 1], '×': r * v[i + 1], '÷': r / v[i + 1] }[v[i]]; if (r !== +m[2]) say(id, 'why sum', m[0], r); }
  if (x?.i && !ICONS[iconKey(x.i)]) say(id, 'no sprite', x.i);
  if (x?.d) { try { const g = D[x.d[0]](x.d[1], () => 99, 1); if (/NaN|undefined/.test(g)) say(id, 'NaN draw'); } catch (e) { say(id, 'draw', e.message); } }
}
console.log(n, 'questions', bad, 'problems');
