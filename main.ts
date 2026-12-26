import { mkdirSync, writeFileSync } from "node:fs";

// The whole entry: one sentence, the lie you tell yourself every morning.
const LINE = "Coffee, shower, person, in that order, eventually.";

// Fail loudly rather than ship a line the gate would reject (1 to 240 chars).
if (LINE.trim().length === 0 || [...LINE].length > 240) {
  throw new Error(`entry line out of range: ${[...LINE].length} chars`);
}

const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
