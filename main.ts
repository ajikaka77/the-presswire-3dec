// THE PRESSWIRE — the-presswire-3dec (make.fun news-image-20261203 entry). Node 22, standard library only, no network. Copies the committed entry.png byte for byte; two runs write identical files.
import { mkdirSync, copyFileSync } from 'node:fs';
import { dirname } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const entryUrl = new URL('./entry.png', import.meta.url);
const outPath = `${outDir.replace(/\/$/, '')}/entry.png`;

copyFileSync(entryUrl, outPath);
