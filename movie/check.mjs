// Checks screenplays without drawing them: node check.mjs id id ...
import fs from 'fs'; import { prepare, at } from './engine.mjs';
const fx = new Set([...fs.readFileSync(new URL('./sound.py', import.meta.url), 'utf8').matchAll(/'([a-z]+)'/g)].map(m => m[1]));
for (const id of process.argv.slice(2)) try { const f = (await import(`./films/${id}.mjs`)).default; for (const s of f.shots) for (const b of s.beats || []) for (const [n] of b.sfx || []) if (!fx.has(n)) throw new Error(id + ': no sound ' + n); await prepare(f); console.log('ok', id, f.shots.length, 'shots', f.shots.reduce((a, s) => a + (s.beats?.filter(b => b.say).length || 0), 0), 'lines'); } catch (e) { console.log(id, e.message.trim()); }
