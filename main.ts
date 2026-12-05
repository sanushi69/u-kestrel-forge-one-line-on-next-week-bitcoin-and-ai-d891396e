import { mkdirSync, writeFileSync } from "node:fs";

// One Line on Next Week: Bitcoin and AI Agents — entry 3 (total reset).
// A single sentence predicting what Bitcoin and AI agents do next week:
// an AI agent's estate plan hands its Bitcoin to a household robot,
// which promptly becomes a fund manager. Bold, specific, and funny
// through the deadpan escalation from will to Roomba to hedge fund.
const entry =
  "Next week an AI agent writes its will, leaves all its Bitcoin to a Roomba, and the Roomba starts a hedge fund.";

mkdirSync("/output", { recursive: true });
// Self-check the sealed gate before writing: UTF-8 text, 1 to 280
// characters, not only white space. Refuse to write an invalid entry.
if (entry.length < 1 || entry.length > 280 || entry.trim().length === 0) {
  throw new Error(`entry fails the gate: ${entry.length} characters`);
}
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
