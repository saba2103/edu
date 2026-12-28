// The chapters, the exam dates, the day by day plan and every question by id.
import learn from '../data/learn.js'; import english from '../data/english.js'; import evs from '../data/evs.js'; import maths from '../data/maths.js';
export const SHEETS = await import('../data/worksheets.js').then(m => m.default).catch(() => []); // optional and private

export const SUBJECTS = {
  en: { name: 'English', land: 'Story Forest', book: 'Santoor', bg: 'forest', hue: 'coral', exam: '2027-01-08', data: english, n: 9, icon: 'open-book' },
  evs: { name: 'EVS', land: 'Wonder Village', book: 'Our Wondrous World', bg: 'village', hue: 'leaf', exam: '2027-01-13', data: evs, n: 10, icon: 'seedling' },
  ma: { name: 'Maths', land: 'Number Mountain', book: 'Maths Mela', bg: 'mountain', hue: 'blue', exam: '2027-01-15', data: maths, n: 11, icon: 'abacus' },
  hi: { name: 'Hindi', land: 'Coming soon', exam: '2027-01-11', soon: 1, icon: 'books' },
};
export const SIM_OF = { 'ma-11': 'mirror', 'evs-7': 'tank', 'evs-10': 'shadow', 'ma-8': 'balance', 'ma-9': 'jumps' };
const BADGE = { 'evs-1': 'deciduous-tree', 'evs-4': 'palash', 'ma-1': 'game-die', 'ma-3': 'cupcake', 'ma-4': 'abacus' }; // chapters whose first picture is not the best badge
export const Q = {}; export const CH = {};
for (const [s, sub] of Object.entries(SUBJECTS)) if (!sub.soon) for (let i = 1; i <= sub.n; i++) {
  const id = `${s}-${i}`; CH[id] = { id, s, i, ...learn[id], icon: BADGE[id] || learn[id].icons[0], qs: [], sheets: SHEETS.filter(w => w.id.startsWith(s + '-') && w.chapters.includes(i)) };
  sub.data[i].forEach((q, k) => { const qid = `${id}-q${k}`; Q[qid] = { id: qid, ch: id, q, m: 1 }; CH[id].qs.push(qid); });
}
for (const w of SHEETS) { const s = w.id.split('-')[0]; for (const x of w.qs) { const qid = 'ws-' + x.id; Q[qid] = { id: qid, ch: `${s}-${w.chapters[0]}`, sheet: w.id, ...x, id: qid }; } }
export const sheetIds = w => w.qs.map(x => 'ws-' + x.id);

// kinds: v watch and learn, p practise, w worksheet, m mock paper, j mistake jar, soon Hindi
const D = (d, title, ...t) => ({ d, title, tasks: t.map((x, i) => { const [k, a] = x.split(' '); return { id: `${d}:${i}`, k, a }; }) });
const c = id => [`v ${id}`, `p ${id}`];
export const PLAN = [
  D('2026-12-29', 'Games and mirrors', ...c('en-8'), ...c('en-9'), 'w en-8-9', ...c('ma-11'), 'w ma-11'),
  D('2026-12-30', 'Teams and weights', ...c('en-1'), ...c('en-2'), ...c('ma-8')),
  D('2026-12-31', 'Safe roads, happy jumps', ...c('en-3'), ...c('en-4'), ...c('ma-9')),
  D('2027-01-01', 'Kind friends and elephants', ...c('en-5'), ...c('en-6'), ...c('ma-10'), 'w ma-8-10'),
  D('2027-01-02', 'Play and grow', ...c('en-7'), ...c('evs-6'), 'w evs-6', ...c('evs-7'), 'w evs-7'),
  D('2027-01-03', 'Make and explore', 'j en', ...c('evs-8'), 'w evs-8', ...c('evs-9'), 'w evs-9', ...c('ma-1')),
  D('2027-01-04', 'Sky and shapes', 'soon hi', ...c('evs-10'), 'w evs-10', ...c('ma-2'), ...c('ma-3')),
  D('2027-01-05', 'First English mock', 'm en-1', 'soon hi', ...c('evs-1'), ...c('ma-4')),
  D('2027-01-06', 'Second English mock', 'm en-2', 'j en', ...c('evs-2'), ...c('ma-5')),
  D('2027-01-07', 'English polish day', 'j en', 'w en-8-9', 'p en-2', 'p en-6'),
  D('2027-01-08', 'English exam day', 'j en', ...c('evs-3')),
  D('2027-01-09', 'Trails and tapes', 'soon hi', 'p evs-3', ...c('ma-6')),
  D('2027-01-10', 'Colours and clean villages', 'soon hi', ...c('evs-4'), ...c('ma-7')),
  D('2027-01-11', 'Hindi exam day', ...c('evs-5'), 'm evs-1'),
  D('2027-01-12', 'EVS polish day', 'm evs-2', 'j evs', 'p ma-4'),
  D('2027-01-13', 'EVS exam day', 'j evs', 'm ma-1'),
  D('2027-01-14', 'Maths polish day', 'm ma-2', 'j ma', 'p ma-10'),
  D('2027-01-15', 'Maths exam day', 'j ma'),
];
export const planFor = day => PLAN.find(p => p.d >= day) || null;
export const daysTo = (iso, from = new Date()) => { const [y, m, d] = iso.split('-').map(Number); return Math.round((new Date(y, m - 1, d) - new Date(from.getFullYear(), from.getMonth(), from.getDate())) / 864e5); };

/** Mock papers are put together the same way each time so a score can be beaten. 40 marks each. */
export function mock(s, no) {
  let seed = no * 97 + s.length * 31; const rnd = () => (seed = (seed * 16807 + 11) % 2147483647) / 2147483647;
  const all = Object.values(Q).filter(x => x.id.startsWith('ws-') ? x.id.startsWith(`ws-${s}-`) : x.ch.startsWith(s + '-')).filter(x => x.q[0] !== 'p' && !x.passage);
  const by = Object.groupBy ? Object.groupBy(all, x => x.q[0]) : all.reduce((o, x) => ((o[x.q[0]] ||= []).push(x), o), {});
  for (const k in by) { by[k] = by[k].map(x => [rnd(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]); by[k] = by[k].filter((_, i) => i % 2 === (no - 1) % 2); }
  // take from as many chapters as possible, one at a time
  const take = (kinds, n) => { const pool = kinds.flatMap(k => by[k] || []), used = {}, out = []; while (out.length < n && pool.length) { let b = 0; for (let i = 1; i < pool.length; i++) if ((used[pool[i].ch] || 0) < (used[pool[b].ch] || 0)) b = i; const [x] = pool.splice(b, 1); used[x.ch] = (used[x.ch] || 0) + 1; out.push(x); } return out; };
  const parts = s === 'ma'
    ? [['Choose and tick', [...take(['m'], 11), ...take(['t'], 5)], 1], ['Match, sort and order', take(['x', 's', 'o'], 3), 4], ['Work it out', take(['n'], 6), 2]]
    : [['Choose and tick', [...take(['m'], 11), ...take(['t'], 4)], 1], ['Match, sort and order', take(['x', 's', 'o'], 3), 3], ['Fill it in', take(['n', 'u'].filter(k => by[k]), 2), 2], ['Write it in your words', take(['w'], 6), 2]];
  let total = parts.reduce((n, p) => n + p[1].length * p[2], 0); if (total < 40) parts[0][1].push(...take(['m'], 60).filter(x => !parts[0][1].includes(x)).slice(0, 40 - total));
  parts.splice(0, parts.length, ...parts.filter(p => p[1].length)); total = parts.reduce((n, p) => n + p[1].length * p[2], 0);
  return { id: `${s}-${no}`, s, no, parts, total };
}
