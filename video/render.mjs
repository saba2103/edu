// Makes the MP4s: node video/render.mjs <npm dir> <wav dir> <out dir> <id> [id ...]
// Needs ffmpeg, @resvg/resvg-js in <npm dir>, and the Baloo 2 font files (FONT_DIR, default /tmp).
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { spawn } from 'child_process'; import { once } from 'events';
import { VIDEOS } from './scripts.mjs'; import { FPS, THINK, timeline, frame } from './engine.mjs';
const [npm, wavs, outDir, ...ids] = process.argv.slice(2), SR = 24000, FONT = process.env.FONT_DIR || '/tmp';
const { Resvg } = createRequire(npm + '/x.js')('@resvg/resvg-js');
const font = { fontFiles: [500, 700, 800].flatMap(w => [`${FONT}/baloo${w}.ttf`, `${FONT}/balooext${w}.ttf`]), loadSystemFonts: false, defaultFontFamily: 'Baloo 2' };
const index = Object.assign({}, ...fs.readdirSync(wavs).filter(f => f.startsWith('index-')).map(f => JSON.parse(fs.readFileSync(path.join(wavs, f)))));
const cache = {};
/** Samples of one spoken line. */
function voice(line) {
  if (!index[line]) throw new Error('no voice for: ' + line);
  return cache[line] ||= (() => { const b = fs.readFileSync(path.join(wavs, index[line] + '.wav')); const at = b.indexOf('data', 12, 'latin1') + 8; return new Int16Array(b.buffer.slice(b.byteOffset + at, b.byteOffset + b.length - (b.length - at) % 2)); })();
}
function note(buf, t, hz, len, vol, bright = .3) {
  const s = Math.floor(t * SR), n = Math.min(len * SR, buf.length - s);
  for (let i = 0; i < n; i++) { const x = i / SR, env = Math.min(1, x / .008) * Math.exp(-x * 4 / len); buf[s + i] += vol * env * (Math.sin(6.28318 * hz * x) + bright * Math.sin(12.56637 * hz * x) * Math.exp(-x * 6)); }
}
/** Voice, a quiet tune, a pop when things appear and a chime with each answer. */
function sound(tl, seed) {
  const buf = new Float32Array(Math.ceil(tl.total * SR));
  const scale = [0, 2, 4, 7, 9, 12, 14, 16], root = [262, 294, 247, 277][seed % 4]; let r = seed * 7919 + 13; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const beat = .42; let p = 3;
  for (let b = 0, t = .2; t < tl.total - 2; b++, t += beat) {
    if (b % 8 === 0) note(buf, t, root / 2 * 2 ** ([0, 9, 5, 7][(b / 8) % 4] / 12), 3, .035);
    if (b % 2 === 0 || rnd() < .3) { p = Math.max(0, Math.min(7, p + Math.floor(rnd() * 5) - 2)); note(buf, t, root * 2 ** (scale[p] / 12), .9, .028); }
  }
  for (const s of tl.scenes) {
    s.ls.forEach((u, i) => { const v = voice(LINES(s)[i]), o = Math.floor((s.start + u) * SR); for (let k = 0; k < v.length && o + k < buf.length; k++) buf[o + k] += v[k] / 32768; });
    if (s.sc.quiz) {
      const a = s.start + s.ls[1] - .25, q = s.start + s.ls[0] + s.ld[0]; [523, 659, 784, 1047].forEach((f, i) => note(buf, a + i * .07, f, .7, .09));
      for (let i = 0; i < Math.floor(THINK); i++) note(buf, q + .4 + i, 880, .12, .05, 0);
    } else for (let i = 0; i < (s.sc.row?.length || 1); i++) note(buf, s.start + .3 + i * .05, 500 + i * 70, .1, .04, 0);
    if (s.sc.end) [523, 659, 784, 1047, 1319].forEach((f, i) => note(buf, s.start + .1 + i * .1, f, .9, .07));
  }
  const out = Buffer.alloc(44 + buf.length * 2); out.write('RIFF', 0); out.writeUInt32LE(36 + buf.length * 2, 4); out.write('WAVEfmt ', 8); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(1, 22); out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 2, 28); out.writeUInt16LE(2, 32); out.writeUInt16LE(16, 34); out.write('data', 36); out.writeUInt32LE(buf.length * 2, 40);
  for (let i = 0; i < buf.length; i++) out.writeInt16LE(Math.round(Math.max(-1, Math.min(1, buf[i])) * 32000), 44 + i * 2);
  return out;
}
const LINES = s => s.sc.quiz ? [s.sc.quiz[0], s.sc.quiz[3]] : s.sc.say;

fs.mkdirSync(outDir, { recursive: true });
for (const id of ids) {
  const v = VIDEOS[id], tl = timeline(v, l => voice(l).length / SR), wav = path.join(outDir, `.${id}.wav`), tmp = path.join(outDir, `.${id}.mp4`);
  fs.writeFileSync(wav, sound(tl, Object.keys(VIDEOS).indexOf(id)));
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', '1280x720', '-r', FPS, '-i', '-', '-i', wav, '-c:v', 'libx264', '-preset', 'veryfast', '-tune', 'animation', '-crf', '25', '-pix_fmt', 'yuv420p', '-threads', '1', '-c:a', 'aac', '-b:a', '80k', '-movflags', '+faststart', '-shortest', tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.floor(tl.total * FPS);
  for (let i = 0; i < n; i++) if (!ff.stdin.write(new Resvg(frame(tl, v, i / FPS), { font }).render().pixels)) await once(ff.stdin, 'drain');
  ff.stdin.end(); const [code] = await once(ff, 'close'); if (code) throw new Error('ffmpeg failed for ' + id);
  fs.unlinkSync(wav); fs.renameSync(tmp, path.join(outDir, id + '.mp4'));
  // a poster for the app, taken from the opening card
  fs.writeFileSync(path.join(outDir, id + '.svg'), frame(tl, v, 3.2)); console.log(id, tl.total.toFixed(1) + 's');
}
