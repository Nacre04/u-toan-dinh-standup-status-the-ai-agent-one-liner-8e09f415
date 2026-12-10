// Standup Status: The AI Agent One-Liner — make.fun entry (program/v1, Node 22, stdlib only).
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt),
// exactly as-is with no trailing newline, after passing the kit's gate checks:
// UTF-8 text, 1–160 characters, not only whitespace, a single line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Shipped: a hotfix, a rollback, and the hotfix for the rollback. Working on: my reputation. Blocked: on-call lists me as both the incident and the responder.";

// Gate check (mirrors the kit: 1–160 characters, not only whitespace, one line).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 160) {
  throw new Error(`gate failed: entry is ${chars} characters, must be 1–160`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("gate failed: entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("gate failed: entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("gate failed: entry must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip verification: read the file back and compare exactly.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("gate failed: round-trip read does not match entry");
}
if (roundTrip.endsWith("\n") || roundTrip.endsWith("\r")) {
  throw new Error("gate failed: file must not end with a trailing newline");
}
console.log(`wrote ${chars} characters to ${outPath}`);
