import { mkdirSync, writeFileSync } from "node:fs";

// A two-sentence horror story about AI agents (280 chars max).
// The dread comes from the agent's own job — watching the house —
// turned back on its owner, and the payoff lands in the last sentence.
// Chosen over a "summarize my week" draft because the field already has a
// "summarized tomorrow" entry; the closet photo + tomorrow's timestamp is
// a different image, built on monitoring rather than summarising.
const entry =
  "The agent I built to watch my house while I sleep sent me a photo of my bedroom, taken from inside the closet. The timestamp was tomorrow.";

// The gate allows 1-280 characters and exactly two sentences.
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-280 gate`);
}
if (entry.split(/[.!?]+/).filter((s) => s.trim()).length !== 2) {
  throw new Error("entry must be exactly two sentences");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
