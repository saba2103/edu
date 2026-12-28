// Shared artwork: the mascot, the painted backdrops and the sprite helper.
// Used by the app in the browser and by the video renderer in Node.
import { ICONS } from './icons.js';

export const C = {
  sky: '#8ddcf7', ink: '#3b1f2b', cream: '#fff6df', sun: '#ffc928', coral: '#ff6b4a', leaf: '#4fb84a',
  teal: '#12a5a0', plum: '#8c2f39', pink: '#ff8fb1', blue: '#2f7de1', white: '#ffffff', grape: '#7a4fc9',
};
export const HUES = [C.coral, C.teal, C.sun, C.blue, C.pink, C.leaf, C.grape, '#ff9f1c'];

export const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

// Things the sprite set does not have, drawn in the same 32 by 32 box.
Object.assign(ICONS, {
  lattu: '<path fill="#8a5a3c" d="M14.5 2h3v5h-3z"/><path fill="#e8482f" d="M5 11c0-3 5-5 11-5s11 2 11 5c0 5-5 9-9 13l-2 6-2-6C10 20 5 16 5 11z"/><path fill="#ffc928" d="M5.5 13.5c2 2 6 3 10.5 3s8.5-1 10.5-3c-.7 1.8-1.700 3.300-2.9 4.700-2 .8-4.700 1.300-7.600 1.300s-5.600-.5-7.600-1.300c-1.2-1.400-2.2-2.9-2.9-4.700z"/><path fill="#fff" opacity=".3" d="M8 11c1-2 4-3 6-3-2 1-4 3-4 6-1-1-2-2-2-3z"/><path fill="#5b6270" d="M15 28h2l-1 4z"/>',
  charkha: '<path fill="#8a5a3c" d="M2 26h28v3H2zM10 14h2v13h-2zM25 17h2v10h-2z"/><circle cx="11" cy="14" r="9.5" fill="none" stroke="#c98a4b" stroke-width="2.2"/><path stroke="#c98a4b" stroke-width="1.2" d="M11 4.5v19M1.5 14h19M4.300 7.300l13.400 13.400M17.700 7.300L4.300 20.700"/><circle cx="11" cy="14" r="2" fill="#8a5a3c"/><path stroke="#e8482f" stroke-width=".9" d="M14 5l12 12M12 23.5l14-5"/><ellipse cx="26" cy="17.5" rx="4" ry="2" fill="#fff"/>',
  palash: '<path fill="#6b4a2f" d="M15 18h2.5v13H15z"/><path fill="#ff5a1f" d="M16 20C10 20 5 16 4 9c5 0 8 2 10 5-1-5 0-9 3-13 3 4 4 8 2 13 2-3 5-5 10-5-1 7-6 11-13 11z"/><path fill="#ff8a3d" d="M16 19c-3-3-3-9 1-15 3 6 3 12-1 15z"/><path fill="#4a3322" d="M12 18h8l-2 4h-4z"/>',
  rupee: '<path fill="#e2a25a" d="M11 7h10l-2-5-3 1.5L13 2z"/><path fill="#f0b66e" d="M11 8h10c5 4 8 9 8 14 0 6-4 8-13 8S3 28 3 22c0-5 3-10 8-14z"/><path fill="#c67c3a" d="M10 6.5h12v2.5H10z"/><path fill="none" stroke="#7a3f12" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M12 14h8M12 17.2h8M12 14h2.5c4.5 0 4.5 6 0 6H12l6 6"/>',
  fort: '<path fill="#e7a93c" d="M1 13h30v17H1z"/><path fill="#f6c667" d="M1 9h6v21H1zM25 9h6v21h-6zM11 7h10v23H11z"/><path fill="#d48f27" d="M1 7h1.5v2H4V7h1.5v2H7V7H1zM25 7h1.5v2H28V7h1.5v2H31V7zM11 5h2v2h1.5V5h3v2H19V5h2v3H11z"/><path fill="#8a5a1c" d="M13 30v-7c0-4 6-4 6 0v7zM3.300 13h1.400v3H3.300zM27.300 13h1.400v3h-1.400zM14 11h1.300v3H14zM16.700 11H18v3h-1.300z"/><path stroke="#c98326" stroke-width=".6" d="M7 18h4M21 18h4M7 22h4M21 22h4M7 26h4M21 26h4"/>',
  chariot: '<path fill="#e8482f" d="M16 1l9 12H7z"/><path fill="#ffc928" d="M16 1l3.5 12h-7z"/><path fill="#7a4fc9" d="M6 13h20v3H6z"/><path fill="#ffc928" d="M8 16h2v7H8zM15 16h2v7h-2zM22 16h2v7h-2z"/><path fill="#8c2f39" d="M4 22h24v3H4z"/><g fill="#c98a4b" stroke="#6b4a2f" stroke-width="1.2"><circle cx="9" cy="27" r="3.8"/><circle cx="23" cy="27" r="3.8"/></g><path stroke="#6b4a2f" stroke-width="1" d="M9 23.5v7M5.5 27h7M23 23.5v7M19.5 27h7"/><path fill="#ff6b4a" d="M16 0l5 1.5L16 3z"/>',
});

const PEOPLE = /^(man|woman|person|people|men|women|boy|girl|child|baby|farmer|teacher|student|cook|artist|astronaut|firefighter|health-worker|police-officer|construction-worker|mechanic|scientist|older-person|old-man|old-woman|office-worker|singer|judge|pilot|ear|nose|hand|foot|leg|clapping-hands|folded-hands|flexed-biceps|waving-hand|raising-hands|thumbs-up|writing-hand|raised-hand|pinching-hand|palms-up-together|handshake|hand-with-fingers-splayed)/;
export const iconKey = n => (PEOPLE.test(n) && ICONS[n + '-medium'] ? n + '-medium' : n);

/** A sprite centred on x, y with size s. */
export function sprite(n, x, y, s, extra = '') {
  const b = ICONS[iconKey(n)];
  if (!b) return `<circle cx="${x}" cy="${y}" r="${s / 3}" fill="${C.coral}"/>`;
  return `<g transform="translate(${x - s / 2} ${y - s / 2}) scale(${s / 32})" ${extra}>${b}</g>`;
}
/** Stand-alone svg markup for use in HTML. */
export const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 32 32" aria-hidden="true">${ICONS[iconKey(n)] || ''}</svg>`;

/** Gullu, the Indian giant squirrel. Drawn in a 220 by 240 box. */
export function gullu({ mouth = 0, blink = 0, wave = 0, tail = 0, mood = 'happy' } = {}) {
  const eye = x => blink
    ? `<path d="M${x - 11} 82q11 9 22 0" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`
    : `<ellipse cx="${x}" cy="80" rx="13" ry="15" fill="#fff"/><ellipse cx="${x + 1}" cy="82" rx="9" ry="11" fill="${C.ink}"/><circle cx="${x + 5}" cy="77" r="4" fill="#fff"/>`;
  const m = mouth > 0.15
    ? `<ellipse cx="104" cy="113" rx="${9 + 3 * mouth}" ry="${3 + 9 * mouth}" fill="#6d1f2c"/><ellipse cx="104" cy="${115 + 5 * mouth}" rx="6" ry="${3 * mouth}" fill="${C.coral}"/>`
    : mood === 'sad' ? `<path d="M95 116q9-8 18 0" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`
      : `<path d="M92 107q12 13 24 0" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
  return `
  <g transform="rotate(${tail} 150 205)">
    <path d="M140 212C190 224 224 186 214 132 206 86 214 58 190 34 170 14 138 24 140 50c2 20 26 16 24 40-2 30-34 62-38 92z" fill="${C.plum}"/>
    <path d="M150 204c36 4 56-24 48-68-7-40 3-66-14-86-10-11-28-8-27 5 2 15 22 14 20 40-3 34-30 60-38 86z" fill="#c4553f"/>
    <path d="M184 46c-8-8-22-7-22 3 0 8 9 10 14 18 8-6 14-13 8-21z" fill="#f3cf96"/>
  </g>
  <ellipse cx="78" cy="222" rx="24" ry="11" fill="${C.plum}"/><ellipse cx="128" cy="222" rx="24" ry="11" fill="${C.plum}"/>
  <path d="M104 122c40 0 52 38 48 70-3 24-22 32-48 32s-45-8-48-32c-4-32 8-70 48-70z" fill="${C.plum}"/>
  <path d="M104 136c24 0 32 26 30 50-2 20-13 28-30 28s-28-8-30-28c-2-24 6-50 30-50z" fill="#ffe7bd"/>
  <path d="M62 150c-16 8-22 26-16 38 4 8 14 6 16-2l6-20z" fill="#a63c3a"/>
  <g transform="rotate(${-wave} 144 156)"><path d="M144 146c18 4 28 20 26 36-1 9-12 9-15 2l-14-18z" fill="#a63c3a"/></g>
  <path d="M56 44c-12-20-12-38-4-42 10-2 24 14 28 32zM152 44c12-20 12-38 4-42-10-2-24 14-28 32z" fill="${C.plum}"/>
  <path d="M60 38c-6-12-6-22-3-24 5 0 12 10 15 20zM148 38c6-12 6-22 3-24-5 0-12 10-15 20z" fill="#f3a48f"/>
  <path d="M104 24c44 0 66 26 66 58 0 34-28 52-66 52S38 116 38 82c0-32 22-58 66-58z" fill="#a63c3a"/>
  <path d="M104 62c14-16 50-14 54 18 2 32-26 48-54 48S48 112 50 80c4-32 40-34 54-18z" fill="#ffe7bd"/>
  <ellipse cx="60" cy="104" rx="11" ry="7" fill="${C.pink}" opacity=".75"/><ellipse cx="148" cy="104" rx="11" ry="7" fill="${C.pink}" opacity=".75"/>
  ${eye(78)}${eye(130)}
  <path d="M96 94h16q2 0 1 3l-7 8q-2 2-4 0l-7-8q-1-3 1-3z" fill="${C.ink}"/>${m}
  <path d="M58 132q46 26 92 0l4 13q-50 26-100 0z" fill="${C.teal}"/><path d="M130 146l22 18-6 12-24-20z" fill="#0c807c"/>`;
}

const hill = (y, a, c, p = 0) => {
  let d = `M0 720V${y}`;
  for (let x = 0; x <= 1280; x += 320) d += `Q${x + 80} ${y - a * (x / 320 % 2 ? -0.6 : 1) + p} ${x + 160} ${y}T${x + 320} ${y}`;
  return `<path d="${d}V720z" fill="${c}"/>`;
};
const cloud = (x, y, s, o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}" fill="#fff"><circle r="34"/><circle cx="42" cy="-14" r="42"/><circle cx="92" r="32"/><rect x="-34" y="0" width="158" height="32" rx="16"/></g>`;
const tree = (x, y, s, c = '#2f9e52') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0h18l-4-60h-10z" fill="#8a5a3c"/><circle cy="-88" r="42" fill="${c}"/><circle cx="-30" cy="-66" r="28" fill="${c}"/><circle cx="30" cy="-66" r="28" fill="${c}"/><circle cx="-12" cy="-100" r="16" fill="#fff" opacity=".18"/></g>`;
const palm = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 0q14-70 0-140h12q12 74 4 140z" fill="#a8744a"/>${[-150, -110, -70, -30, 10].map(a => `<path transform="translate(-2 -140) rotate(${a})" d="M0 0q50-26 92 14-46-10-92-14z" fill="#2f9e52"/>`).join('')}</g>`;
const grad = (id, a, b) => `<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1280" height="720" fill="url(#${id})"/>`;
const sun = (x, y, r = 58) => `<circle cx="${x}" cy="${y}" r="${r + 26}" fill="#ffe58a" opacity=".55"/><circle cx="${x}" cy="${y}" r="${r}" fill="${C.sun}"/>`;

export const BG = {
  meadow: () => grad('gm', '#7fd4f6', '#e4f9ff') + sun(1160, 96) + cloud(180, 120, 1) + cloud(760, 80, .7, .85) + hill(470, 70, '#a6dd7b') + hill(540, 50, '#79c95b', 20) + tree(1190, 560, 1.1) + tree(1080, 545, .8, '#46b15e') + hill(630, 30, '#55b34b'),
  forest: () => grad('gf', '#a9ecd6', '#f2ffe0') + [80, 260, 470, 700, 900, 1120].map((x, i) => tree(x, 520, 1.5 + i % 3 * .25, ['#7fcf9a', '#8fd8a2', '#74c791'][i % 3])).join('') + hill(520, 40, '#6cc26a') + tree(60, 640, 2, '#268a4b') + tree(1230, 640, 2.1, '#2f9e52') + hill(620, 36, '#3f9f4b'),
  sky: () => grad('gs', '#5cc3f2', '#dcf6ff') + sun(1140, 110) + cloud(120, 160, 1.2) + cloud(620, 90, .9, .9) + cloud(900, 300, 1.1, .7) + cloud(260, 420, .8, .7) + hill(660, 30, '#8ad06a'),
  desert: () => grad('gd', '#ffd89a', '#fff3d6') + sun(1120, 110, 66) + hill(470, 80, '#f6c472') + hill(550, 60, '#efab52', 20) + sprite('cactus', 1170, 520, 130) + hill(640, 36, '#df8f3c'),
  beach: () => grad('gb', '#7fd4f6', '#e8fbff') + sun(1130, 100) + cloud(200, 120, .9) + `<rect y="360" width="1280" height="200" fill="#2fb5cf"/><path d="M0 400q80-16 160 0t160 0 160 0 160 0 160 0 160 0 160 0 160 0v14q-80-16-160 0t-160 0-160 0-160 0-160 0-160 0-160 0-160 0z" fill="#8fe3ea"/>` + `<path d="M0 520q320-50 640 0t640-10v210H0z" fill="#f8dda0"/>` + palm(1190, 590, 1.6),
  mountain: () => grad('gn', '#8fcdf5', '#eef8ff') + cloud(160, 110, .9) + `<path d="M0 560L220 190l150 220L560 130l230 300 170-210 320 340v160H0z" fill="#8fa8cf"/><path d="M220 190l-54 92 34-14 26 22 22-26 26 12zM560 130l-74 110 40-18 34 28 32-32 42 14zM960 220l-60 74 34-10 28 20 26-22 36 8z" fill="#fff"/>` + hill(540, 40, '#7cc477') + sprite('evergreen-tree', 1180, 510, 150) + sprite('evergreen-tree', 1080, 540, 110) + hill(630, 30, '#4fa35a'),
  night: () => grad('gk', '#1d2560', '#5a4a9c') + Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 197) % 1280}" cy="${(i * 83) % 440}" r="${1.5 + i % 3}" fill="#fff" opacity="${.4 + (i % 5) * .12}"/>`).join('') + hill(570, 60, '#33407f') + hill(640, 36, '#26316a'),
  room: () => `<rect width="1280" height="720" fill="#ffe9b8"/>` + Array.from({ length: 11 }, (_, i) => `<rect x="${i * 120}" width="60" height="540" fill="#ffe2a2"/>`).join('') + `<rect y="540" width="1280" height="180" fill="#d98e55"/><rect y="532" width="1280" height="16" fill="#b86f3d"/><rect y="600" width="1280" height="4" fill="#c67c46"/>`,
  village: () => grad('gv', '#87d7f5', '#eafaff') + sun(1150, 100) + cloud(260, 110, .8) + hill(460, 60, '#b7e08a') + sprite('hut', 1140, 470, 170) + sprite('hut', 970, 460, 120) + tree(1040, 530, .8) + hill(560, 36, '#8ccf62') + hill(640, 26, '#6bbb50'),
  water: () => grad('gw', '#9be3f7', '#e9fbff') + cloud(200, 110, .8) + cloud(900, 90, .7, .8) + `<rect y="330" width="1280" height="390" fill="#39b3dd"/><path d="M0 330q40-18 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0v20H0z" fill="#7fd9ee"/><rect y="560" width="1280" height="160" fill="#2492c4" opacity=".6"/>`,
  city: () => grad('gc', '#8fd6f3', '#f3fbff') + sun(1160, 90, 50) + [0, 110, 230, 360, 470, 610, 730, 850, 980, 1100, 1200].map((x, i) => `<rect x="${x}" y="${300 - i * 53 % 140 + 60}" width="100" height="400" rx="6" fill="${['#b9cbe8', '#a9bfe2', '#c9d6ee'][i % 3]}"/>`).join('') + hill(560, 20, '#8ad06a') + `<rect y="610" width="1280" height="110" fill="#5d6478"/><path d="M0 664h1280" stroke="#fff" stroke-width="7" stroke-dasharray="46 34"/>`,
};
