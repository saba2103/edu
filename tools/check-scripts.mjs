import { VIDEOS } from '../video/scripts.mjs'; import { ICONS } from '../app/js/icons.js'; import { iconKey, BG } from '../app/js/art.js'; import { D } from '../app/js/draw.js'; import { frame, timeline } from '../video/engine.mjs';
let bad = 0, words = 0; const walk = (o, f) => { if (Array.isArray(o)) o.forEach(x => walk(x, f)); };
for (const [id, v] of Object.entries(VIDEOS)) {
  const tl = timeline(v, l => Math.max(1.2, l.split(' ').length / 2.6)); words += tl.scenes.flatMap(s => s.sc.quiz ? [s.sc.quiz[0], s.sc.quiz[3]] : s.sc.say).join(' ').split(' ').length;
  for (const sc of v.scenes) { for (const [i] of sc.row || []) if (!ICONS[iconKey(i)]) { console.log(id, 'no sprite', i); bad++; } for (const i of sc.icons || []) if (!ICONS[iconKey(i)]) { console.log(id, 'no sprite', i); bad++; } if (sc.bg && !BG[sc.bg]) console.log(id, 'bg', sc.bg); if (sc.d && !D[sc.d[0]]) console.log(id, 'draw', sc.d[0]); }
  for (const p of [.02, .3, .55, .8, .99]) if (/NaN|undefined/.test(frame(tl, v, tl.total * p))) { console.log(id, 'NaN at', p); bad++; }
}
console.log(Object.keys(VIDEOS).length, 'videos', words, 'words', bad, 'problems');
