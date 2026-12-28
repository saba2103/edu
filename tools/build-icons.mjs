// Collects every sprite name used in the app and videos and writes app/js/icons.js.
// Usage: node tools/build-icons.mjs <path to @iconify-json/fluent-emoji-flat/icons.json>
import fs from 'fs';
import path from 'path';
const set = JSON.parse(fs.readFileSync(process.argv[2])).icons;
const root = path.resolve(import.meta.dirname, '..');
const files = ['app/js', 'app/data', 'video', 'tools'].flatMap(d => fs.readdirSync(path.join(root, d)).filter(f => /\.(m?js)$/.test(f) && f !== 'icons.js').map(f => path.join(root, d, f)));
const used = new Set(), out = {};
for (const f of files) for (const m of fs.readFileSync(f, 'utf8').matchAll(/['"`]([a-z0-9][a-z0-9-]+)['"`]/g)) used.add(m[1]);
for (const n of [...used].sort()) {
  const k = set[n + '-medium'] ? n + '-medium' : n;
  if (set[k]) out[k] = set[k].body;
}
fs.writeFileSync(path.join(root, 'app/js/icons.js'), '// Sprites: Fluent Emoji Flat by Microsoft, MIT licence. Built by tools/build-icons.mjs.\nexport const ICONS = {\n' + Object.entries(out).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join('\n') + '\n};\n');
console.log(Object.keys(out).length, 'sprites');
