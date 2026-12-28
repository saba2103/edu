// Turns a video script plus voice timings into one SVG frame at any moment.
import { BG, C, HUES, esc, gullu, sprite } from '../app/js/art.js';
import { D, back, chip, clamp, ease, text, width, wrap } from '../app/js/draw.js';

export const FPS = 24, THINK = 4.5, GAP = 0.32, TAIL = 0.7;

/** Lines the voice reads for a scene, in order. */
export function linesOf(sc) {
  if (sc.quiz) return [sc.quiz[0], sc.quiz[3]];
  return sc.say;
}
/** Work out when every scene and line starts. dur(line) gives seconds of speech. */
export function timeline(v, dur) {
  let t = 0; const out = [];
  for (const sc of v.scenes) {
    let u = 0.55; const ls = [], ld = [];
    linesOf(sc).forEach((l, i) => { const d = dur(l); ls.push(u); ld.push(d); u += d + (sc.quiz && i === 0 ? THINK : GAP); });
    const len = u + TAIL; out.push({ sc, start: t, len, ls, ld }); t += len;
  }
  return { scenes: out, total: t };
}

const bgCache = {};
const bg = n => (bgCache[n] ||= `<g>${BG[n]()}</g>`);

function row(items, A, n) {
  const m = items.length, per = m > 5 ? Math.ceil(m / 2) : m, rows = Math.ceil(m / per), s = rows > 1 ? 140 : Math.min(210, 900 / per * .78);
  return items.map(([ic, l, at], i) => {
    const r = Math.floor(i / per), inRow = r === rows - 1 ? m - per * r : per, x = 500 + (i % per - (inRow - 1) / 2) * (1000 / per), y = rows > 1 ? 85 + r * 238 : 190;
    const k = back(A(at ?? i * n / m) / .5); if (k <= 0) return '';
    const L = wrap(l || '', 28, 1000 / per - 30);
    return `<g transform="translate(${x} ${y}) scale(${k})">${sprite(ic, 0, 0, s)}${L[0] ? L.map((q, j) => chip(q, 0, s / 2 + 26 + j * 42, 27)).join('') : ''}</g>`;
  }).join('');
}

export function frame(tl, v, t) {
  let i = tl.scenes.findIndex(s => t < s.start + s.len); if (i < 0) i = tl.scenes.length - 1;
  const S = tl.scenes[i], sc = S.sc, u = t - S.start, n = S.ls.length;
  const startOf = a => { const k = Math.min(Math.floor(a), n - 1); return S.ls[k] + (a - k) * S.ld[k]; };
  const A = a => u - startOf(a);
  let li = 0; while (li < n - 1 && u >= S.ls[li + 1] - .1) li++;
  const talking = S.ls.some((s, j) => u > s && u < s + S.ld[j] - .15);
  const mouth = talking ? Math.abs(Math.sin(u * 11) * .7 + Math.sin(u * 17) * .3) : 0;
  const blink = (t % 3.7) < .13, G = { mouth, blink, wave: sc.wave || i === 0 ? 26 * Math.sin(u * 6) : 6 * Math.sin(u * 2), tail: 4 * Math.sin(t * 1.8) };
  let g = '';
  if (sc.title) { // opening card
    const k = back(u / .7);
    g += `<g transform="translate(760 270) scale(${k})"><rect x="-430" y="-150" width="860" height="${sc.sub ? 300 : 260}" rx="46" fill="${C.ink}" opacity=".2" transform="translate(0 12)"/><rect x="-430" y="-150" width="860" height="${sc.sub ? 300 : 260}" rx="46" fill="${C.coral}"/>${text(sc.top, 0, width(sc.title, 76) > 780 ? -98 : -78, 38, '#ffe58a')}${wrap(sc.title, 76, 780).map((q, j, L) => text(q, 0, 22 + (j - (L.length - 1) / 2) * 78, L.length > 1 ? 70 : 78, '#fff', { w: 800 })).join('')}${sc.sub ? text(sc.sub, 0, 120, 32, '#fff') : ''}</g>`;
    g += (sc.icons || []).map((q, j, L) => sprite(q, 760 + (j - (L.length - 1) / 2) * 170, 505 + 9 * Math.sin(u * 3 + j), 150 * back((u - .7 - j * .25) / .5) || .01)).join('');
    g += `<g transform="translate(40 ${200 + 5 * Math.sin(u * 3)}) scale(1.6)">${gullu(G)}</g>`;
  } else {
    if (sc.quiz) {
      const [q, opts, ans] = sc.quiz, rev = u >= S.ls[1] - .2, th = clamp((u - S.ls[0] - S.ld[0]) / THINK), L = wrap(q, 42, 900);
      g += `<rect x="250" y="92" width="980" height="${L.length > 1 ? 150 : 104}" rx="30" fill="${C.ink}" opacity=".18"/><rect x="250" y="84" width="980" height="${L.length > 1 ? 150 : 104}" rx="30" fill="#fffaf0"/>` + L.map((s, j) => text(s, 740, (L.length > 1 ? 144 : 150) + j * 56, 42)).join('');
      opts.forEach((o, j) => { const two = opts.length > 3, w = two ? 470 : 760, x = two ? 495 + (j % 2) * 490 : 740, y = (two ? 320 + Math.floor(j / 2) * 118 : 308 + j * 96), ok = rev && j === ans, no = rev && j !== ans, k = back((u - .5 - j * .18) / .4) * (ok ? 1.05 + .03 * Math.sin(u * 8) : 1); g += k <= 0 ? '' : `<g transform="translate(${x} ${y}) scale(${k})" opacity="${no ? .45 : 1}"><rect x="${-w / 2}" y="-34" width="${w}" height="78" rx="38" fill="${C.ink}" opacity=".2"/><rect x="${-w / 2}" y="-40" width="${w}" height="78" rx="38" fill="${ok ? C.leaf : HUES[[3, 0, 6, 1][j]]}"/>${text(o, 0, 12, Math.min(38, w * 1.75 / Math.max(6, o.length)), '#fff')}${ok ? sprite('glowing-star', w / 2 - 6, -30, 74) : ''}</g>`; });
      if (th > 0 && !rev) { const a = th * 2 * Math.PI, X = 126, Y = 180; g += `<circle cx="${X}" cy="${Y}" r="62" fill="#fff"/><path d="M${X} ${Y}V${Y - 52}A52 52 0 ${a > Math.PI ? 0 : 1} 0 ${X + 52 * Math.sin(a)} ${Y - 52 * Math.cos(a)}Z" fill="${C.sun}"/>` + text(Math.ceil(THINK * (1 - th)), X, Y + 20, 56) + chip('Think!', X, Y + 92, 32, C.coral, '#fff'); }
      if (rev && u - S.ls[1] < 2.4) g += confetti(u - S.ls[1] + .2);
    } else {
      if (sc.head) g += chip(sc.head, 740, 52, 38, C.coral, '#fff', back(u / .45));
      g += `<g transform="translate(${240} ${sc.head ? 112 : 84})">`;
      if (sc.row) g += row(sc.row, A, n);
      if (sc.d) g += D[sc.d[0]](sc.d[1] || {}, A, u);
      g += '</g>';
      if (sc.end) g += confetti(u);
    }
    g += `<g transform="translate(14 ${352 + 3 * Math.sin(u * 3)}) scale(1.02)">${gullu(G)}</g>`;
  }
  // captions
  const cap = linesOf(sc)[li], show = u > S.ls[li] - .1 && !(sc.quiz && li === 0 && u > S.ls[0] + S.ld[0] + .3);
  if (show && !(sc.quiz && li === 0)) { const L = wrap(cap, 31, 1100); g += `<rect x="40" y="${704 - L.length * 42 - 22}" width="1200" height="${L.length * 42 + 20}" rx="22" fill="${C.ink}" opacity=".86"/>` + L.map((q, j) => text(q, 640, 704 - (L.length - 1 - j) * 42 - 24, 31, '#fff', { w: 500 })).join(''); }
  g += `<rect y="712" width="1280" height="8" fill="#fff" opacity=".5"/><rect y="712" width="${1280 * t / tl.total}" height="8" fill="${C.sun}"/>`;
  // scene changes: a leaf coloured wipe
  const w = Math.min(u / .35, 1), e = Math.min((S.start + S.len - t) / .3, 1);
  const wipe = i > 0 && w < 1 ? `<circle cx="640" cy="360" r="${760 * (1 - ease(w))}" fill="${C.sun}"/>` : i < tl.scenes.length - 1 && e < 1 ? `<circle cx="640" cy="360" r="${760 * ease(1 - e)}" fill="${C.sun}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">${bg(sc.bg || v.bg || 'meadow')}${g}${wipe}</svg>`;
}
const confetti = u => Array.from({ length: 36 }, (_, i) => { const x = (i * 211) % 1240 + 20, y = -40 + (u * (190 + i * 37 % 160)) - (i * 53) % 260; return y > 720 || y < -30 ? '' : `<rect x="${x + 20 * Math.sin(u * 3 + i)}" y="${y}" width="16" height="10" rx="3" fill="${HUES[i % 8]}" transform="rotate(${u * 200 + i * 40} ${x} ${y})"/>`; }).join('');
