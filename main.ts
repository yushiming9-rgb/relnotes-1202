import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

// One line, at most 160 characters, written to the output dir.
const ENTRY =
  "v41.0 \u2014 'I'll start Monday' bug patched again. Reopens every Monday at 00:01. Closing as WONTFIX: ships reliably, users report no pain.";

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log('entry.txt written:', ENTRY.length, 'chars');
