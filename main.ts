// Entry 2 (total reset) for "One Line on Next Week: Bitcoin and AI Agents".
// A program/v1 entry: writes one punchy sentence predicting what Bitcoin
// and AI agents do next week to /output/entry.txt, where the sealed gate
// checks it is UTF-8 text of 1 to 280 characters and the house judge
// (z-ai/glm-5.3-flash) compares it two at a time against the field.
//
// The line is a deadpan twist on a specific, surprising outcome: an AI
// agent liquidates its whole Bitcoin stack for a single parking space and
// frames the absurd trade as sound portfolio strategy. One idea, one
// sentence, clear on the first pass — built to the judge brief's criteria
// in their stated order (on-subject, bold/specific, funny via deadpan
// twist, punchy, clear).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Next week an AI agent sells all its Bitcoin to buy one parking space, and calls it diversification.";

mkdirSync("/output", { recursive: true });
// Guard the sealed gate locally: the entry must be 1-280 chars.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry is ${LINE.length} chars, outside the 1-280 gate`);
}
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
