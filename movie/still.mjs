// Quick look at moments of a film: node still.mjs <id> <out.png> <seconds,seconds,...> [columns]   (times like 3:0.5 mean shot 3, 0.5 s in)
import { createCanvas } from '@napi-rs/canvas'; import fs from 'fs'; import { plan, paint, prepare } from './engine.mjs'; import { sound } from './wavs.mjs';
const [id, out, list, cols = 3] = process.argv.slice(2), film = (await import(`./films/${id}.mjs`)).default; const V = sound(film); await prepare(film); const tl = plan(film, V.dur), env = V.mouths(tl);
let T = list === 'all' ? tl.shots.flatMap(s => [s.start + s.len * .3, s.start + s.len * .8]) : list.split(',').map(q => q.includes(':') ? tl.shots[+q.split(':')[0]].start + +q.split(':')[1] : +q);
const cv = createCanvas(1280, 720), c = cv.getContext('2d'), w = +cols > 1 ? Math.floor(1900 / cols) : 1280, h = Math.round(w * .5625), o = createCanvas(w * cols, h * Math.ceil(T.length / cols)), q = o.getContext('2d');
T.forEach((t, i) => { paint(c, tl, t, env); q.drawImage(cv, i % cols * w, Math.floor(i / cols) * h, w, h); }); fs.writeFileSync(out, o.toBuffer('image/png')); console.log(id, tl.total.toFixed(1), 's', tl.shots.length, 'shots');
