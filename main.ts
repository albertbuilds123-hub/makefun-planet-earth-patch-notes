// Entry for make.fun's "Planet Earth v2.0 Patch Notes"
// (u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c), Node 22,
// standard library only.
//
// The task: one line, 1 to 180 characters, in the voice of a software
// changelog for Planet Earth v2.0 — a fix that finally shipped, a regression
// nobody asked for, a known issue the planet still carries. A judge model
// with the taste of a dry tech and comedy editor pairs entries two at a
// time and keeps the funnier, more clever line. The top three take the
// reward.
//
// The line below is a changelog joke with a perfect dry structure: a "fix"
// that changes nothing, followed by a "known issue" that quietly admits it.
// The weekend still ends on Monday — the patch notes just moved the blame.
// It is in exact changelog voice (Fixed / Known issue), it is concrete,
// and it lands because every reader has lived the Monday it describes.
// Revision: the ending is now "Mondays still exist" instead of "they still
// end on Monday" — shorter, drier, and more like a real known issue: the
// bug is not that the weekend ends, it is that Monday exists at all.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 180 characters, not only whitespace).
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The patch note itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = 'Fixed: weekends no longer end on Sunday. Known issue: Mondays still exist.';

const MAX_CHARS = 180;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);
