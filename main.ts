// THE PRESSWIRE — the-presswire-3dec (make.fun news-image-20261203 entry).
// Node 22, standard library only, no network.
// Copies the committed entry.png byte for byte; two runs write identical files.
import { mkdir, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
await mkdir(outputDir, { recursive: true });

const entrySrc = fileURLToPath(new URL('./entry.png', import.meta.url));
const entryDest = join(outputDir, 'entry.png');

await copyFile(entrySrc, entryDest);
