// Plays a list of questions: practice rounds with help, or a mock paper with marks at the end.
import { esc, gullu, icon } from './art.js'; import { W, fit, picture, rich } from './widgets.js'; import { play, speak, hush } from './sound.js'; import { S, save, answered } from './store.js';
const YES = ['Super!', 'You did it!', 'Brilliant!', 'Wow, well done!', 'Yes! Yes! Yes!', 'So smart!', 'Shabash!'], NO = ['Good try!', 'Almost there!', 'Nice thinking!', 'Mistakes help us grow!'];
const pick = a => a[Math.floor(Math.random() * a.length)];
export const mascot = (o = {}, cls = '') => `<svg class="gullu ${cls}" viewBox="0 0 235 240" aria-hidden="true">${gullu(o)}</svg>`;
export function confetti(n = 60) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; const fx = document.getElementById('fx'), c = ['#ff6b4a', '#12a5a0', '#ffc928', '#2f7de1', '#ff8fb1', '#4fb84a', '#7a4fc9'];
  const box = document.createElement('div'); box.innerHTML = Array.from({ length: n }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${c[i % 7]};animation-delay:${Math.random() * .5}s;animation-duration:${1.6 + Math.random() * 1.4}s;--x:${Math.random() * 160 - 80}px"></i>`).join(''); fx.append(box); setTimeout(() => box.remove(), 3800);
}
/** opts = {title, exam, marks:{id:n}, sections:{id:title}, onEnd({right,total,score,max,wrong}), onQuit} */
export function run(root, list, opts) {
  let i = 0, combo = 0, right = 0, score = 0, max = 0, redo = 0, gained = 0; const wrong = [], log = [], queue = list.slice(), first = list.length; const ses = { alive: true };
  const quit = () => { ses.alive = false; hush(); opts.onQuit(); };
  function show() {
    if (!ses.alive) return; if (i >= queue.length) return end();
    const it = queue[i], q = it.q, w = W[q[0]](q), again = i >= first;
    root.innerHTML = `<main class="play" id="main"><header class="bar"><button class="round" data-quit aria-label="Stop and go back">${icon('cross-mark')}</button><div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="${queue.length}" aria-valuenow="${i}"><i style="width:${100 * i / queue.length}%"></i><span style="left:${100 * i / queue.length}%">${icon('chestnut')}</span></div><div class="count">${opts.exam ? `${i + 1}/${queue.length}` : `<span class="combo${combo > 1 ? ' on' : ''}">${icon('fire')}${combo}</span>`}</div></header>
      <section class="qcard">${opts.sections?.[it.id] ? `<p class="tag">${esc(opts.sections[it.id])}</p>` : again ? '<p class="tag">One more try!</p>' : ''}
      ${it.passage ? `<details class="passage" ${i && queue[i - 1].passage === it.passage ? '' : 'open'}><summary>${icon('open-book')} Read this first</summary><p>${esc(it.passage).replace(/\n/g, '<br>')}</p></details>` : ''}
      <div class="qtop"><h2 class="q" tabindex="-1">${rich(q[1])}</h2><button class="round say" aria-label="Read it to me">${icon('speaker-high-volume')}</button></div>
      <div class="pbox">${picture(q, false)}</div><div class="work">${w.html}</div>${opts.exam ? '' : `<div class="help"><button class="btn small hint">${icon('light-bulb')} Hint</button><p class="hintmsg" aria-live="polite"></p></div>`}</section><div class="foot" aria-live="polite"></div></main>`;
    fit(root.querySelector('.pbox .pic:not(.sp) svg')); scrollTo(0, 0); const el = root.querySelector('.work'); root.querySelector('[data-quit]').onclick = () => { play('tap'); quit(); };
    root.querySelector('.say').onclick = () => speak(q[1].replace(/_{2,}/g, 'blank') + (q[0] === 'm' ? '. ' + [...el.querySelectorAll('.opt span')].map(s => s.textContent).join(', or ') : ''));
    let hinted = false; const h = root.querySelector('.hint'); if (h) h.onclick = () => { hinted = true; play('pop'); root.querySelector('.hintmsg').textContent = w.hint(el); if (q[0] !== 'm') h.disabled = true; };
    w.wire(el, (s, self) => { if (!ses.alive) return; hush(); if (opts.exam) return examDone(it, s, w); practiceDone(it, s, self, w, hinted, again); });
  }
  function examDone(it, s, w) {
    const m = opts.marks[it.id] || 1, got = Math.round(s * m * 2) / 2; score += got; max += m; answered(it.id, s); if (s < 1) wrong.push(it); log.push({ it, s, got, m, a: w.answer }); play('tap'); save();
    root.querySelectorAll('.ok,.no').forEach(b => b.classList.remove('ok', 'no')); const last = i === queue.length - 1;
    foot(`<div class="sheet mid"><p>Saved! ${last ? 'That was the last one.' : 'Keep going.'}</p><button class="btn go next">${last ? 'See my marks' : 'Next'}</button></div>`);
  }
  function practiceDone(it, s, self, w, hinted, again) {
    const q = it.q, good = s === 1, half = s >= .5 && s < 1; if (!again) answered(it.id, s); else if (good) answered(it.id, 1);
    if (good) { combo++; if (!again) right++; const n = (hinted || again ? 1 : 2) + (combo > 2 && !again ? 1 : 0); gained += n; S().acorns += n; play('right', combo); if (combo && combo % 5 === 0) confetti(40); }
    else { combo = 0; play('wrong'); if (!again) { wrong.push(it); if (!self && redo < 3) { redo++; queue.push(it); } } }
    save(); const pic = picture(q, true), box = root.querySelector('.pbox'); if (q[4]?.d && pic) { box.innerHTML = pic; fit(box.querySelector('svg')); } root.querySelector('.help')?.remove();
    const why = typeof q[3] === 'string' ? q[3] : '', sh = !good && !self && !/^[tm]$/.test(q[0]) ? `<p class="right">${esc(w.answer).replace(/\n/g, '<br>')}</p>` : '';
    foot(`<div class="sheet ${good ? 'yes' : 'oops'}">${mascot(good ? { wave: 24, mouth: .7 } : { mood: half || self ? 'happy' : 'sad' }, good ? 'jump' : 'nod')}<div class="msg"><h3>${good ? pick(YES) : half ? 'So close!' : pick(NO)}${good ? `<span class="plus">+${(hinted || again ? 1 : 2) + (combo > 2 && !again ? 1 : 0)} ${icon('chestnut')}</span>` : ''}</h3>${sh}${why ? `<p>${rich(why)}</p>` : ''}</div><button class="btn go next">${i === queue.length - 1 ? 'Finish' : 'Next'}</button></div>`);
  }
  function foot(html) { const f = root.querySelector('.foot'); f.innerHTML = html; const n = f.querySelector('.next'); n.onclick = () => { play('tap'); i++; show(); }; n.focus({ preventScroll: true }); document.body.style.setProperty('--foot', f.offsetHeight + 'px'); }
  function end() { ses.alive = false; opts.onEnd({ right, total: first, score, max, wrong, log, gained, root }); }
  show(); return { stop() { ses.alive = false; hush(); } };
}
