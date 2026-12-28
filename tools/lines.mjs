import { VIDEOS } from '../video/scripts.mjs'; import { linesOf } from '../video/engine.mjs'; import fs from 'fs';
fs.writeFileSync(process.argv[2], JSON.stringify([...new Set(Object.values(VIDEOS).flatMap(v => v.scenes.flatMap(linesOf)))]));
