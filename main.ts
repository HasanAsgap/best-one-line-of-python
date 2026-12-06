// Best One Line of Python — entry for the make.fun bounty
// "u-mfnakmal-best-one-line-of-python-04eb5875".
// The entry itself lives in entry.txt: one line of Python, 1-500 chars.
// This program checks it against the gate (one line, not blank, within
// the length cap) and copies it byte-for-byte to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 500;

function fail(message: string): never {
  throw new Error(message);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) fail("MAKEFUN_OUTPUT_DIR is not set");

const entry = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");

if (entry.length < 1 || entry.length > MAX_CHARS) {
  fail(`entry.txt must be 1-${MAX_CHARS} characters, got ${entry.length}`);
}
if (entry.trim().length === 0) fail("entry.txt must not be whitespace-only");
if (entry !== entry.trim()) {
  fail("entry.txt must not start or end with whitespace");
}
if (entry.includes("\n") || entry.includes("\r")) {
  fail("entry.txt must be a single line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`entry.txt written (${entry.length} characters)`);
