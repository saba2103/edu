// One widget per kind of question. Each returns { html, wire(el, done) } and calls done(score 0..1).
import { esc, icon } from './art.js'; import { D } from './draw.js'; import { play } from './sound.js';
export const shuffle = (a, seed = Math.random() * 1e6) => { a = a.slice(); let r = Math.floor(seed) + 1; for (let i = a.length - 1; i > 0; i--) { r = (r * 16807) % 2147483647; const j = r % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const rich = s => esc(s).replace(/_{2,}/g, '<span class="gap"></span>').replace(/(^|[^\d/])(\d{1,2})\/(\d{1,2})(?![\d/])/g, '$1<span class="fr"><i>$2</i><i>$3</i></span>');
const AFTER = ['spinner', 'foil', 'plate', 'braille', 'moon', 'numline', 'strips', 'place', 'pairs', 'net', 'torch'];
/** The picture for a question. Before answering it never gives the answer away. */
export function picture(q, shown) {
  const x = q[4]; if (!x) return ''; if (x.i) return `<div class="pic sp">${icon(x.i)}</div>`;
  if (!shown && (AFTER.includes(x.d[0]) || (x.d[0] === 'solids' && q[0] === 'm' && !/how many/i.test(q[1])))) return '';
  return `<div class="pic"><svg viewBox="-10 -30 1020 520" role="img" aria-label="Picture for this question">${D[x.d[0]](x.d[1], shown ? () => 99 : l => (l < 1 ? 99 : -1), 1)}</svg></div>`;
}
/** Trim the empty space around a drawing so its words are easy to read on a phone. */
export function fit(svg) { if (!svg) return; try { const b = svg.getBBox(), m = 18; if (b.width > 60) svg.setAttribute('viewBox', `${b.x - m} ${b.y - m} ${b.width + 2 * m} ${b.height + 2 * m}`); } catch { /* not on screen */ } }
const norm = s => String(s).toLowerCase().replace(/[₹,.!?'"]/g, '').replace(/\brs\b/g, '').replace(/\s+/g, ' ').trim();
const digits = s => (/^\D{0,3}\d[\d,]*\s*[a-z]*$/i.test(String(s).trim()) ? String(s).replace(/\D/g, '') : null);
export const same = (typed, ok) => ok.some(o => norm(o) === norm(typed) || (digits(o) && digits(o) === digits(typed)));
const HUE = ['c0', 'c1', 'c2', 'c3', 'c4', 'c5'];
const checkBtn = '<button class="btn go check" disabled>Check</button>';

export const W = {
  m([, , opts]) {
    const o = shuffle(opts), long = opts.some(x => x.length > 22), wide = opts.some(x => x.split(' ').some(w => w.length > 7));
    return { html: `<div class="opts${long ? ' long' : wide ? ' mid' : ''}">${o.map((x, i) => `<button class="opt ${HUE[i]}" data-i="${i}"><b>${'ABCDE'[i]}</b><span>${rich(x)}</span></button>`).join('')}</div>`,
      hint(el) { const w = [...el.querySelectorAll('.opt')].filter(b => o[b.dataset.i] !== opts[0] && !b.disabled); shuffle(w).slice(0, Math.max(1, Math.ceil(w.length / 2))).forEach(b => { b.disabled = true; b.classList.add('gone'); }); return w.length > 1 ? 'I took away some wrong ones. Look again!' : 'Only one is left!'; },
      wire(el, done) { el.querySelectorAll('.opt').forEach(b => b.onclick = () => { const right = o[b.dataset.i] === opts[0]; el.querySelectorAll('.opt').forEach(z => { z.disabled = true; if (o[z.dataset.i] === opts[0]) z.classList.add('ok'); }); if (!right) b.classList.add('no'); done(right ? 1 : 0); }); }, answer: opts[0] };
  },
  t([, , yes]) {
    return { html: `<div class="opts two"><button class="opt big c1" data-v="1">${icon('thumbs-up')}<span>True</span></button><button class="opt big c0" data-v="0">${icon('thumbs-down')}<span>False</span></button></div>`,
      hint: () => 'Read it slowly once more. Is every word right?',
      wire(el, done) { el.querySelectorAll('.opt').forEach(b => b.onclick = () => { const right = !!+b.dataset.v === yes; el.querySelectorAll('.opt').forEach(z => { z.disabled = true; if (!!+z.dataset.v === yes) z.classList.add('ok'); }); if (!right) b.classList.add('no'); done(right ? 1 : 0); }); }, answer: yes ? 'True' : 'False' };
  },
  n([, , ok]) {
    const num = digits(ok[0]), pad = '1234567890'.split('');
    return { html: `<div class="type"><input class="ans" aria-label="Your answer" autocomplete="off" autocapitalize="off" spellcheck="false" ${num ? 'inputmode="none"' : ''} placeholder="${num ? '?' : 'type here'}">${num ? `<div class="pad">${pad.map(d => `<button class="key" data-k="${d}">${d}</button>`).join('')}<button class="key del" data-k="x" aria-label="Delete">⌫</button></div>` : ''}${checkBtn}</div>`,
      hint: () => (num ? `The answer has ${num.length} digit${num.length > 1 ? 's' : ''}. The first one is ${num[0]}.` : `It starts with "${ok[0][0].toUpperCase()}" and has ${ok[0].length} letters.`),
      wire(el, done) {
        const i = el.querySelector('.ans'), c = el.querySelector('.check'), up = () => { c.disabled = !i.value.trim(); };
        el.querySelectorAll('.key').forEach(k => k.onclick = () => { play('tap'); i.value = k.dataset.k === 'x' ? i.value.slice(0, -1) : (i.value + k.dataset.k).slice(0, 9); up(); });
        const go = () => { if (c.disabled) return; const right = same(i.value, ok); i.disabled = c.disabled = true; el.querySelectorAll('.key').forEach(k => { k.disabled = true; }); el.querySelector('.pad')?.remove(); c.remove(); i.classList.add(right ? 'ok' : 'no'); done(right ? 1 : 0); };
        i.oninput = up; c.onclick = go; i.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } }; if (matchMedia('(pointer:fine)').matches) i.focus();
      }, answer: ok[0] };
  },
  x([, , pairs]) {
    const L = shuffle(pairs.map((_, i) => i)), R = shuffle(pairs.map((_, i) => i));
    return { html: `<p class="how">Tap one on the left, then its partner.</p><div class="match"><div>${L.map(i => `<button class="mt" data-s="l" data-i="${i}">${rich(pairs[i][0])}</button>`).join('')}</div><div>${R.map(i => `<button class="mt" data-s="r" data-i="${i}">${rich(pairs[i][1])}</button>`).join('')}</div></div>${checkBtn}`,
      hint: el => { const b = el.querySelector('.mt[data-s="l"]:not([data-to])') || el.querySelector('.mt[data-s="l"]'); return `"${pairs[b.dataset.i][0]}" goes with "${pairs[b.dataset.i][1]}".`; },
      wire(el, done) {
        let sel = null; const c = el.querySelector('.check'), all = [...el.querySelectorAll('.mt')], find = (s, i) => all.find(b => b.dataset.s === s && b.dataset.i === String(i));
        const paint = () => { let k = 0; all.forEach(b => { b.className = 'mt' + (b === sel ? ' sel' : ''); }); all.filter(b => b.dataset.s === 'l' && b.dataset.to !== undefined).forEach(b => { const h = HUE[k++ % 6]; b.classList.add('on', h); find('r', b.dataset.to).classList.add('on', h); }); c.disabled = k < pairs.length; };
        const free = b => { if (b.dataset.s === 'l') delete b.dataset.to; else all.forEach(z => { if (z.dataset.s === 'l' && z.dataset.to === b.dataset.i) delete z.dataset.to; }); };
        all.forEach(b => b.onclick = () => { play('tap'); if (sel && sel.dataset.s !== b.dataset.s) { const l = b.dataset.s === 'l' ? b : sel, r = l === b ? sel : b; free(l); free(r); l.dataset.to = r.dataset.i; sel = null; play('pop'); } else sel = sel === b ? null : b; paint(); });
        c.onclick = () => { let n = 0; all.forEach(b => { b.disabled = true; if (b.dataset.s !== 'l') return; const j = b.dataset.to, ok = pairs[j][1] === pairs[b.dataset.i][1]; n += ok; b.classList.add(ok ? 'ok' : 'no'); find('r', j).classList.add(ok ? 'ok' : 'no'); }); c.remove(); done(n / pairs.length); };
      }, answer: pairs.map(p => `${p[0]}: ${p[1]}`).join('\n') };
  },
  o([, , items]) {
    let mix = shuffle(items.map((_, i) => i)); if (mix.every((v, i) => v === i)) mix = mix.reverse();
    return { html: `<p class="how">Tap them in the right order. Tap again to take one back.</p><div class="order">${mix.map(i => `<button class="ord" data-i="${i}"><b></b><span>${rich(items[i])}</span></button>`).join('')}</div>${checkBtn}`,
      hint: () => `Start with "${items[0]}".`,
      wire(el, done) {
        const seq = [], c = el.querySelector('.check'), all = [...el.querySelectorAll('.ord')], paint = () => { all.forEach(b => { const k = seq.indexOf(+b.dataset.i); b.classList.toggle('on', k >= 0); b.querySelector('b').textContent = k >= 0 ? k + 1 : ''; }); c.disabled = seq.length < items.length; };
        all.forEach(b => b.onclick = () => { const i = +b.dataset.i, k = seq.indexOf(i); if (k >= 0) seq.splice(k, 1); else seq.push(i); play('tap'); paint(); });
        c.onclick = () => { let n = 0; all.forEach(b => { b.disabled = true; const i = +b.dataset.i, ok = seq[i] === i; n += ok; b.classList.add(ok ? 'ok' : 'no'); b.querySelector('b').textContent = i + 1; }); all.sort((a, b) => a.dataset.i - b.dataset.i).forEach(b => b.parentNode.append(b)); c.remove(); done(n / items.length); };
      }, answer: items.map((x, i) => `${i + 1}. ${x}`).join('\n') };
  },
  s([, , bins]) {
    const names = Object.keys(bins), list = shuffle(names.flatMap((b, k) => bins[b].map(x => [x, k])));
    return { html: `<p class="how">Tap a card, then tap its basket.</p><div class="cards">${list.map(([x], i) => `<button class="sc" data-i="${i}">${rich(x)}</button>`).join('')}</div><div class="bins">${names.map((b, k) => `<div class="bin ${HUE[[1, 0, 3][k]]}" data-b="${k}" role="button" tabindex="0"><h4>${esc(b)}</h4><div class="in"></div></div>`).join('')}</div>${checkBtn}`,
      hint: el => { const b = el.querySelector('.cards .sc') || el.querySelector('.sc'), [x, k] = list[b.dataset.i]; return `"${x}" goes in "${names[k]}".`; },
      wire(el, done) {
        let sel = null, over = false; const c = el.querySelector('.check'), pool = el.querySelector('.cards'), all = [...el.querySelectorAll('.sc')];
        const mark = b => { sel = b; all.forEach(z => z.classList.toggle('sel', z === b)); }, up = () => { c.disabled = !!pool.querySelector('.sc'); pool.classList.toggle('empty', !pool.querySelector('.sc')); };
        all.forEach(b => b.onclick = e => { e.stopPropagation(); if (over) return; play('tap'); if (b.closest('.bin') && sel && sel !== b) { b.closest('.bin').click(); return; } mark(sel === b ? null : b); });
        el.querySelectorAll('.bin').forEach(n => { n.onclick = () => { if (over || !sel) return; n.querySelector('.in').append(sel); play('pop'); const next = pool.querySelector('.sc'); mark(next); up(); }; n.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); n.click(); } }; });
        mark(all[0]);
        c.onclick = () => { over = true; mark(null); let n = 0; all.forEach(b => { b.disabled = true; const k = list[b.dataset.i][1], ok = +b.closest('.bin').dataset.b === k; n += ok; b.classList.add(ok ? 'ok' : 'no'); }); c.remove(); done(n / all.length); };
      }, answer: names.map(b => `${b}: ${bins[b].join(', ')}`).join('\n') };
  },
  u([, , word]) {
    let L = shuffle([...word]); if (L.join('') === word) L = L.reverse();
    return { html: `<div class="slots">${[...word].map(() => '<i></i>').join('')}</div><div class="letters">${L.map(x => `<button class="key" data-l="${x}">${x}</button>`).join('')}</div><button class="btn small undo">Undo</button>${checkBtn}`,
      hint: () => `It starts with ${word.slice(0, 2)}.`,
      wire(el, done) {
        const seq = [], c = el.querySelector('.check'), sl = [...el.querySelectorAll('.slots i')], paint = () => { sl.forEach((s, i) => { s.textContent = seq[i]?.dataset.l || ''; }); c.disabled = seq.length < word.length; };
        el.querySelectorAll('.letters .key').forEach(b => b.onclick = () => { play('tap'); b.disabled = true; seq.push(b); paint(); }); el.querySelector('.undo').onclick = () => { const b = seq.pop(); if (b) b.disabled = false; paint(); };
        c.onclick = () => { const ok = seq.map(b => b.dataset.l).join('') === word; el.querySelector('.undo').remove(); c.remove(); sl.forEach(s => s.classList.add(ok ? 'ok' : 'no')); done(ok ? 1 : 0); };
      }, answer: word };
  },
  w([, , model]) {
    return { html: `<textarea class="write" rows="3" aria-label="Your answer" placeholder="Say it aloud, or write it here or in your notebook"></textarea><button class="btn go show">Show the answer</button><div class="model" hidden><h4>${icon('light-bulb')} A good answer</h4><p>${rich(model)}</p><p class="how">How close was yours?</p><div class="self"><button class="opt c1" data-v="1">${icon('star-struck')}<span>I got it</span></button><button class="opt c2" data-v=".5">${icon('thinking-face')}<span>Almost</span></button><button class="opt c0" data-v="0">${icon('seedling')}<span>Still learning</span></button></div></div>`,
      hint: () => `Try starting with: "${model.split(' ').slice(0, 4).join(' ')}..."`,
      wire(el, done) { const s = el.querySelector('.show'); s.onclick = () => { play('pop'); s.remove(); el.querySelector('.model').hidden = false; }; el.querySelectorAll('.self .opt').forEach(b => b.onclick = () => { el.querySelectorAll('.self .opt').forEach(z => { z.disabled = true; }); b.classList.add('picked'); done(+b.dataset.v, true); }); }, answer: model };
  },
  p([, , note]) {
    return { html: `<div class="paper">${icon('crayon')}<p>This one is for paper. Take your notebook and colours!</p>${note ? `<p class="how">Hint: ${esc(note)}</p>` : ''}</div><button class="btn go show">I did it</button>`, hint: () => note || 'Take your time and make it neat.', wire(el, done) { el.querySelector('.show').onclick = e => { e.target.remove(); done(1, true); }; }, answer: note || '' };
  },
};
