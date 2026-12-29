// Makes the movies: node render.mjs <out dir> <id> [id ...]      env: VOICE_DIR, FONT_DIR
// Frames are painted by several workers, each a slice of the film, then joined.
import { createCanvas } from '@napi-rs/canvas'; import fs from 'fs'; import path from 'path'; import { spawn } from 'child_process'; import { once } from 'events'; import { fileURLToPath } from 'url';
import { FPS, plan, paint, prepare } from './engine.mjs'; import { sound, VDIR } from './wavs.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), [outDir, ...ids] = process.argv.slice(2); fs.mkdirSync(outDir, { recursive: true });
const run = async (cmd, a) => { const p = spawn(cmd, a, { stdio: ['ignore', 'inherit', 'inherit'], env: process.env }), [code] = await once(p, 'close'); if (code) throw new Error(cmd + ' failed'); };
const slice = process.env.SLICE; // "2/4" in a worker
for (const id of ids) {
  const film = (await import(`./films/${id}.mjs`)).default, V = sound(film), tl = plan(film, V.dur), n = Math.floor(tl.total * FPS), tmp = path.join(outDir, `.${id}`);
  if (slice) {
    await prepare(film); const [k, of] = slice.split('/').map(Number), a = Math.floor(n * k / of), b = Math.floor(n * (k + 1) / of), m = V.mouths(tl), cv = createCanvas(1280, 720), c = cv.getContext('2d');
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', '1280x720', '-r', FPS, '-i', '-', '-c:v', 'libx264', '-preset', 'faster', '-tune', 'animation', '-crf', '28', '-pix_fmt', 'yuv420p', '-threads', '1', `${tmp}-${k}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = a; i < b; i++) { paint(c, tl, i / FPS, m); if (!ff.stdin.write(Buffer.from(cv.data()))) await once(ff.stdin, 'drain'); }
    ff.stdin.end(); await once(ff, 'close'); continue;
  }
  const of = +(process.env.JOBS || 4), t0 = Date.now();
  fs.writeFileSync(tmp + '.json', JSON.stringify({ total: tl.total, seed: [...id].reduce((s, q) => s + q.charCodeAt(0), 0), voice: tl.voice.map(v => { const f = V.file(v); if (!f) throw new Error('no voice for: ' + v.say); return [v.t, f]; }), music: tl.music, sfx: tl.sfx, amb: tl.amb }));
  await Promise.all([run('python3', [here + '/sound.py', tmp + '.json', VDIR, tmp + '.wav']), ...Array.from({ length: of }, (_, k) => { const p = spawn(process.execPath, [fileURLToPath(import.meta.url), outDir, id], { stdio: 'inherit', env: { ...process.env, SLICE: `${k}/${of}` } }); return once(p, 'close').then(([code]) => { if (code) throw new Error('worker failed'); }); })]);
  fs.writeFileSync(tmp + '.txt', Array.from({ length: of }, (_, k) => `file '${path.resolve(`${tmp}-${k}.mp4`)}'`).join('\n'));
  await run('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', tmp + '.txt', '-i', tmp + '.wav', '-c:v', 'copy', '-af', 'loudnorm=I=-17:TP=-1.5:LRA=11', '-ar', '44100', '-c:a', 'aac', '-b:a', '112k', '-movflags', '+faststart', '-shortest', path.join(outDir, id + '.mp4')]);
  await run('ffmpeg', ['-v', 'error', '-y', '-ss', '2.8', '-i', path.join(outDir, id + '.mp4'), '-frames:v', '1', '-vf', 'scale=960:-1', '-q:v', '4', path.join(outDir, id + '.jpg')]);
  for (const f of fs.readdirSync(outDir)) if (f.startsWith(`.${id}`)) fs.unlinkSync(path.join(outDir, f));
  console.log(id, tl.total.toFixed(1) + 's film,', ((Date.now() - t0) / 1000).toFixed(0) + 's to make');
}
