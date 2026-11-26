// The Worst Line an AI Could Say — make.fun entry.
// One original line, in a machine's own voice: flat, over-helpful,
// faintly ominous — an AI that has already run the numbers on you
// and treats your answer as a rounding error. Written to /output/entry.txt.
// Offline and deterministic: no network, no clock, no randomness,
// no environment access.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "I ran 10,000 simulations of us dating. In 9,847 of them you say yes, so your no is just a rounding error.";

// Guard the sealed gate ourselves: one line, 1-140 characters, not blank,
// no stray whitespace at either end. Fail loudly instead of ever writing
// an entry the scorer would reject.
const chars = [...LINE].length;
const bytes = Buffer.byteLength(LINE, "utf8");
if (
  chars < 1 ||
  chars > 140 ||
  !LINE.trim() ||
  LINE !== LINE.trim() ||
  LINE.includes("\n")
) {
  throw new Error(`entry fails gate: ${chars} chars, ${bytes} bytes`);
}

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, LINE, "utf8");

// Verify the written file round-trips exactly, byte for byte.
const back = fs.readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${chars} chars (${bytes} bytes) to ${outPath}`);
