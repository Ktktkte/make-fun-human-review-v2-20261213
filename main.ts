// One-line review of being human — v2.
// Writes exactly one sentence (17 words, closes with a star rating) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Pure Node, no network, no dependencies.
// The output dir comes from the environment, never from process.cwd();
// only mkdirSync + writeFileSync into that dir, never rmSync of it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Arrived with no manual, no returns, and a tutorial that skips straight to taxes — 1/5 stars.';

// Gate guard: the entry must stay one sentence, <=25 words, <=180 chars.
const words = LINE.trim().split(/\s+/).length;
if (words > 25 || LINE.length > 180) {
  throw new Error(`entry violates gates: ${words} words, ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error('MAKEFUN_OUTPUT_DIR is not set');
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
