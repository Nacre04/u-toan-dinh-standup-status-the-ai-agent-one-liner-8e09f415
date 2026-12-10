// Standup Status: The AI Agent One-Liner — make.fun entry (program/v1, Node 22, stdlib only).
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt),
// exactly as-is with no trailing newline. The entry is validated before writing
// (UTF-8 text, 1–160 characters, not only whitespace, a single line, no
// leading/trailing whitespace) and verified by a round-trip read after writing.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Shipped: a hotfix, a rollback, and the hotfix for the rollback. Working on: my reputation. Blocked: on-call lists me as both the incident and the responder.";

// Validation gate (mirrors the kit): reject the entry before writing if it
// contains a newline or has leading/trailing whitespace.
function validateEntry(entry: string): number {
  const chars = [...entry].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`gate failed: entry is ${chars} characters, must be 1–160`);
  }
  if (entry.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate failed: entry must be a single line (contains a newline)");
  }
  if (entry !== entry.trim()) {
    throw new Error("gate failed: entry must not start or end with whitespace");
  }
  return chars;
}

const chars = validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip verification: read the file back and compare exactly,
// exiting non-zero on any mismatch. Compare both as text and as bytes,
// so an encoding difference cannot slip through.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("gate failed: round-trip read does not match entry");
}
const roundTripBytes = readFileSync(outPath);
if (!roundTripBytes.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("gate failed: round-trip bytes do not match entry");
}
if (roundTrip.endsWith("\n") || roundTrip.endsWith("\r")) {
  throw new Error("gate failed: file must not end with a trailing newline");
}
console.log(`wrote ${chars} characters to ${outPath} (round-trip verified)`);
