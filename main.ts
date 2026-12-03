// THE WORLD LEDGER — the-world-ledger-3dec (make.fun news-image-20261203 entry).
// Node 22, standard library only, no network. Copies the rendered entry.png that the
// repository holds to the output directory; two runs write the same bytes.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
// Two runs are byte-identical: the PNG is committed, never re-rendered.
copyFileSync(new URL('./entry.png', import.meta.url), join(out, 'entry.png'));
