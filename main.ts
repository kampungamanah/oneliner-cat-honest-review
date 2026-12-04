// One Line Only: Your Cat's Honest Review of You
// Writes a single line — the honest review my cat would give me — to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Five stars for the warm laptop; docked one because he closes the bathroom door like I don't pay rent in hair.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
