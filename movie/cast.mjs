// How every character looks and sounds. voice: [Kokoro voice, speed, pitch]
const tiger = c => { c.fillStyle = '#ffc928'; c.beginPath(); c.arc(0, 0, 13, 0, 7); c.fill(); c.strokeStyle = '#3b1f2b'; c.lineWidth = 2.4; c.stroke(); c.lineWidth = 3; c.lineCap = 'round'; for (const [a, b, d, e] of [[-6, -11, -5, -5], [0, -12, 0, -6], [6, -11, 5, -5], [-12, 1, -7, 1], [12, 1, 7, 1]]) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); } c.fillStyle = '#3b1f2b'; c.beginPath(); c.arc(-4, 0, 1.7, 0, 7); c.arc(4, 0, 1.7, 0, 7); c.fill(); c.beginPath(); c.arc(0, 4, 3, 0, 3.14); c.stroke(); };
const TIGER = { wear: 'tee', top: '#ff8a1f', bottom: '#3b2b57', shoe: '#fff3df', badge: tiger }, GREEN = { wear: 'tee', top: '#2fa84f', bottom: '#1d4f33', shoe: '#fff3df', stripe: '#fff' };
export const CAST = {
  gullu: { voice: ['bf_emma', .96, 1.09] }, narrator: { voice: ['bf_emma', .93, 1] },
  prakash: { ...TIGER, skin: '#b97a4e', hair: 'side', voice: ['am_puck', 1, 1.2] },
  prakashkurta: { wear: 'kurta', top: '#d9402f', trim: '#ffd15c', bottom: '#fff3df', skin: '#b97a4e', hair: 'side', voice: ['am_puck', 1, 1.2] },
  ravi: { ...TIGER, skin: '#9c6240', hair: 'curly', voice: ['am_michael', 1, 1.3] },
  deepa: { ...TIGER, skin: '#c98a5e', hair: 'pony', ribbon: '#ffc928', lash: 1, voice: ['af_bella', 1, 1.12] },
  guneet: { ...TIGER, skin: '#d49a6c', hair: 'patka', cloth: '#2f7de1', voice: ['am_liam', 1, 1.28] },
  nidhi: { ...TIGER, skin: '#a86c47', hair: 'plaits', ribbon: '#fff', lash: 1, voice: ['af_nova', 1, 1.16] },
  imran: { ...TIGER, skin: '#c58557', hair: 'spiky', voice: ['am_echo', 1, 1.26] },
  meher: { ...GREEN, skin: '#d39a70', hair: 'bob', band: '#ffc928', lash: 1, voice: ['af_sarah', 1, 1.12] },
  green1: { ...GREEN, skin: '#8f5a3a', hair: 'short', voice: ['am_eric', 1, 1.25] },
  green2: { ...GREEN, skin: '#bf8156', hair: 'cap', cloth: '#1d4f33', voice: ['am_eric', 1, 1.25] },
  referee: { size: 'adult', wear: 'police', top: '#ffffff', bottom: '#2b2f45', shoe: '#222', skin: '#a56a45', hair: 'side', moustache: 1, voice: ['bm_george', 1, 1] },
  grandpa: { size: 'old', wear: 'dhoti', top: '#fff8ea', trim: '#d98a2b', bottom: '#fffdf5', skin: '#a8704a', hair: 'turban', cloth: '#e8482f', moustache: 1, hairCol: '#f1ece6', glasses: '#4a2f22', voice: ['bm_lewis', .92, .96] },
  grandma: { size: 'old', wear: 'saree', top: '#7a4fc9', trim: '#ffc928', pallu: '#a888e6', bottom: '#7a4fc9', skin: '#b07a52', hair: 'bun', hairCol: '#d9d4d2', flower: 1, bindi: 1, glasses: '#4a2f22', earring: '#ffc928', bangle: '#e0243a', voice: ['bf_isabella', .9, .95] },
  mother: { size: 'adult', wear: 'saree', top: '#e0356b', trim: '#ffc928', pallu: '#ff7d9f', bottom: '#e0356b', skin: '#bf8156', hair: 'bun', bindi: 1, lash: 1, earring: '#ffc928', bangle: '#ffc928', flower: 1, voice: ['af_heart', .97, 1] },
  father: { size: 'adult', wear: 'kurta', top: '#3f8fd6', trim: '#fff', bottom: '#fff3df', skin: '#a86c47', hair: 'side', moustache: 1, voice: ['am_fenrir', .97, 1] },
};
