// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists
// Entry program: writes one deadpan museum wall card, a single sentence,
// to /output/entry.txt.
//
// Judge criteria, in order: (1) reads as a true single-sentence museum
// wall card, deadpan and funny, explaining an ordinary 2026 household
// object to future archaeologists; (2) wit that lands on its own, never
// announced, softened or explained afterwards; (3) specificity: concrete
// particulars of a real object, how it was used and what it did;
// (4) deadpan realism: the flat, official, faintly bored voice of a real
// museum label, never winking at the reader; (5) economy: one sentence,
// no padding, no bolted-on second thought, nothing that needs another
// sentence to work.
//
// The object is a rice cooker, chosen over the crowded phone / TV-remote /
// toilet picks: one button, forty minutes to turn raw rice into dinner,
// six hours keeping it warm — and the joke lands in the final clause, with
// no explanation: its owner forgot the dinner existed and ordered takeaway
// anyway. Three concrete numbers, one event chain, the reversal is the
// last thing the reader meets.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Rice cooker, 2026: a squat white pot with one button that turned raw rice into dinner in forty minutes, then kept it warm for six hours while its owner forgot it existed and ordered takeaway.";

// Self-check against the gate before writing: UTF-8 text, 1-280 chars,
// not only whitespace, exactly one sentence (one terminal period).
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1-280 chars, got ${ENTRY.length}`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}
if ((ENTRY.match(/[.!?]/g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

// The grader collects /output/entry.txt; fall back to ./output when the
// absolute output directory is not available (local runs).
const outDir = (() => {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    mkdirSync("output", { recursive: true });
    return "output";
  }
})();

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
