// Writes the app data that is generated from other files.
//   app/data/learn.js       picture cards for every chapter, taken from the video scripts
//   app/data/worksheets.js  practice made from a private worksheet bank (kept out of git)
// Usage: node tools/build-data.mjs [question-bank.json]
import fs from 'fs'; import { VIDEOS } from '../video/scripts.mjs';
const out = {};
for (const [id, v] of Object.entries(VIDEOS)) {
  const first = v.scenes[0];
  out[id] = { title: first.title, icons: first.icons, cards: v.scenes.slice(1, -1).filter(s => !s.quiz).map(s => ({ head: s.head, say: s.say, ...(s.row ? { row: s.row.map(r => r.slice(0, 2)) } : {}), ...(s.d ? { d: s.d } : {}) })) };
}
fs.writeFileSync('app/data/learn.js', '// Built by tools/build-data.mjs from the video scripts.\nexport default ' + JSON.stringify(out) + ';\n');
console.log(Object.keys(out).length, 'chapters,', Object.values(out).reduce((n, c) => n + c.cards.length, 0), 'learn cards');

const file = process.argv[2];
if (file) {
  const bank = JSON.parse(fs.readFileSync(file)), sheets = [], count = {};
  const split = s => s.split(/,\s*(?![^(]*\))/).map(x => x.trim()).filter(Boolean), bare = s => s.replace(/\s*\([^)]*\)\s*\.?$/, '').replace(/\.$/, '').trim(), note = s => (s.match(/\(([^)]*)\)\s*\.?$/) || [])[1] || '', cap = s => s && s[0].toUpperCase() + s.slice(1);
  const num = s => /^[₹\d][\d,]*(\.\d+)?( ?[a-z÷×]*)?$/i.test(s) ? s.replace(/[^\d.]/g, '') : null;
  const chunks = (a, n) => { const k = Math.ceil(a.length / n); return Array.from({ length: k }, (_, i) => a.slice(Math.floor(i * a.length / k), Math.floor((i + 1) * a.length / k))); };
  for (const sh of bank.sheets) {
    const qs = []; const add = (id, q, g) => { count[q[0]] = (count[q[0]] || 0) + 1; qs.push({ id, q, m: g.marks / g.parts.length, ...(g.passage ? { passage: g.passage } : {}) }); };
    for (const g of sh.groups) {
      const lead = g.instruction.replace(/\.$/, ''), sib = g.parts.map(p => bare(p.answer));
      if (g.type === 'match') { for (const c of chunks(g.parts, 5)) { if (new Set(c.map(p => bare(p.answer))).size < c.length) c.forEach(p => add(p.id, ['w', `${lead}: ${p.question}`, p.answer], g)); else { count.x = (count.x || 0) + 1; qs.push({ id: c[0].id, q: ['x', g.instruction, c.map(p => [p.question, bare(p.answer)])], m: g.marks * c.length / g.parts.length }); } } continue; }
      for (const p of g.parts) {
        const a = p.answer, q = p.question, opts = p.options;
        if (g.type === 'draw' || g.type === 'copy' || /^Paper practice/.test(a)) { add(p.id, ['p', `${lead}${/\?$/.test(lead) ? "" : ":"} ${q}`, a.replace(/^Paper practice( only)?\.?,?\s*/, '').replace(/^and in.*/, '')], g); continue; }
        if (g.type === 'order' && /^1\. /.test(a)) { add(p.id, ['o', g.instruction, a.split(/\s*\d+\. /).filter(Boolean).map(s => s.replace(/\.$/, ''))], g); continue; }
        if (g.type === 'sort' && /: /.test(a)) { const bins = Object.fromEntries(a.replace(/usually /g, '').split(/\.\s*(?=[A-Z][a-z]+: )/).map(s => { const [k, v] = s.replace(/\.$/, '').split(': '); return [k, v.split(', ')]; })); add(p.id, ['s', g.instruction, bins], g); continue; }
        if (g.type === 'multi_select' && opts) { const yes = split(a); add(p.id, ['s', g.instruction, { 'Yes': yes, 'No': opts.filter(o => !yes.includes(o)) }], g); continue; }
        if (g.type === 'unjumble') { add(p.id, ['u', `${lead}${/\?$/.test(lead) ? "" : ":"} ${q}`, bare(a).toUpperCase().replace(/[^A-Z]/g, '')], g); continue; }
        if (opts?.length === 2 && opts.includes('True')) { add(p.id, ['t', q, /^True/.test(a), note(a)], g); continue; }
        if (opts) { const right = opts.find(o => o.toLowerCase() === bare(a).toLowerCase()) || opts.find(o => bare(a).toLowerCase().startsWith(o.toLowerCase())) || opts.find(o => a.toLowerCase().includes(o.toLowerCase())); if (right) { add(p.id, ['m', g.type === 'mcq' && !/____|\?/.test(q) ? `${lead}: ${q}` : q, [right, ...opts.filter(o => o !== right)], note(a)], g); continue; } }
        if (g.type === 'odd_one_out') { const o = split(q.replace(/\.$/, '')); if (o.includes(bare(a))) { add(p.id, ['m', g.instruction, [bare(a), ...o.filter(x => x !== bare(a))], cap(note(a))], g); continue; } }
        if (g.type === 'transform') { add(p.id, ['n', `${g.instruction} ${q}`, [bare(a)]], g); continue; }
        if (g.type === 'select_word') { const w = q.replace(/[.?!,]/g, '').split(' '); if (w.includes(bare(a)) && w.length <= 8) { add(p.id, ['m', `${lead}${/\?$/.test(lead) ? "" : ":"} ${q}`, [bare(a), ...w.filter(x => x !== bare(a))].slice(0, 5)], g); continue; } }
        const n = num(bare(a)) || (g.type === 'word_problem' ? num((a.match(/= (₹?[\d,]+(?: ?[a-z]+)?)$/i) || [])[1] || '') : null);
        if (n) { add(p.id, ['n', g.type === 'word_problem' ? `${g.instruction} ${q}` : /\?|\.|____/.test(q) ? q : q + ' = ?', [n], a.length > n.length + 3 ? a : ''], g); continue; }
        if (/fill_blank|one_word|picture_name|classify|map/.test(g.type)) {
          const others = [...new Set(sib)].filter(s => s.toLowerCase() !== bare(a).toLowerCase() && s.length < Math.max(28, bare(a).length + 12)), ql = (g.type === 'fill_blank' && /____/.test(q)) || /\?$/.test(q) ? q : `${lead}: ${q}`;
          if (/\((visit|want|[a-z]+)\)/.test(q) && g.type === 'fill_blank') { add(p.id, ['n', q, [bare(a)]], g); continue; }
          if (others.length >= 2 && bare(a).length < 40) { const k = p.id.charCodeAt(p.id.length - 1); add(p.id, ['m', ql, [bare(a), ...others.sort((x, y) => (x.length * 7 + k) % 5 - (y.length * 7 + k) % 5).slice(0, 3)], note(a)], g); continue; }
        }
        add(p.id, ['w', g.type === 'paragraph' ? `${g.instruction} ${q}` : /\?$|____/.test(q) ? q : `${lead}${/\?$/.test(lead) ? "" : ":"} ${q}`, a.replace(/^Sample: /, '')], g);
      }
    }
    sheets.push({ id: sh.id, subject: sh.subject, chapters: sh.chapters, qs });
  }
  fs.writeFileSync('app/data/worksheets.js', '// Private: practice from class worksheets. Not in git.\nexport default ' + JSON.stringify(sheets) + ';\n');
  console.log(sheets.map(s => s.id + ' ' + s.qs.length).join(', '), count);
}
