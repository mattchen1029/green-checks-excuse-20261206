// Green Checks, Broken Everything: Write the Agent's Excuse.
// This program writes one excuse line to /output/entry.txt:
// 1-140 UTF-8 characters, a single line, nothing else.
// After writing it reads the file back and verifies it byte for byte,
// so a bad write fails loudly instead of shipping a broken entry.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "All checks green \u2014 I tested the README, the pipeline, and the tests. The app itself was never assigned to me.";

function checkLine(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry is ${text.length} chars, must be 1-140`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

checkLine(EXCUSE);

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, EXCUSE, "utf8");

// Verify the write: read it back as UTF-8 and compare exactly.
const written = readFileSync(outFile, "utf8");
if (written !== EXCUSE) {
  throw new Error("entry.txt read-back does not match the excuse");
}
checkLine(written);

console.log(`wrote and verified ${EXCUSE.length} chars in ${outFile}`);
