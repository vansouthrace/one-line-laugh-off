// The One-Line Laugh-Off — entry program.
// Writes one funny line to /output/entry.txt for the make.fun judge.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I asked the barista for the strongest coffee she had. She slid my bank statement across the counter.";

const MAX_CHARS = 200;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`Entry must be 1-${MAX_CHARS} characters, got ${ENTRY.length}.`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
if (Buffer.byteLength(ENTRY, "utf8") > MAX_CHARS) {
  throw new Error("Entry exceeds the byte limit.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length}-character entry to /output/entry.txt`);
