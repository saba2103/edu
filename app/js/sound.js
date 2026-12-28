// Little sounds made on the spot, and reading aloud with the device's own voice.
import { S } from './store.js';
let ctx;
function ac() { try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx; } catch { return null; } }
function tone(f, at, len, vol = .12, type = 'sine', to) {
  const a = ac(); if (!a) return; const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(a.destination); o.start(t); o.stop(t + len + .02);
}
const FX = {
  tap: () => tone(520, 0, .08, .06, 'triangle'), pop: () => tone(380, 0, .12, .1, 'sine', 760),
  right: combo => [523, 659, 784].forEach((f, i) => tone(f * 2 ** (Math.min(combo || 0, 5) / 12), i * .07, .3, .11, 'triangle')),
  wrong: () => { tone(280, 0, .2, .08, 'triangle'); tone(220, .13, .28, .08, 'triangle'); },
  win: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * .11, .42, .11, 'triangle')),
  splash: () => { for (let i = 0; i < 6; i++) tone(900 - i * 110, i * .03, .12, .05, 'sine', 200); }, clink: () => { tone(1400, 0, .15, .06); tone(1900, .03, .12, .04); }, boing: () => tone(260, 0, .22, .09, 'sine', 620),
};
export const play = (n, x) => { if (S().sound) FX[n]?.(x); };

let voice;
const pick = () => { const v = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); return v.find(x => /en[-_]IN/i.test(x.lang)) || v.find(x => /en[-_]GB/i.test(x.lang)) || v[0]; };
export const canSpeak = () => 'speechSynthesis' in window && speechSynthesis.getVoices().length > 0;
export function speak(s) { if (!canSpeak()) return; hush(); voice ||= pick(); const u = new SpeechSynthesisUtterance(String(s).replace(/_{2,}/g, ' blank ').replace(/₹/g, ' rupees ').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−| - /g, ' minus ')); if (voice) u.voice = voice; u.lang = voice?.lang || 'en-IN'; u.rate = .88; u.pitch = 1.1; speechSynthesis.speak(u); }
export function hush() { try { speechSynthesis.cancel(); } catch { /* not supported */ } }
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => { voice = null; document.documentElement.classList.toggle('can-speak', canSpeak()); };
