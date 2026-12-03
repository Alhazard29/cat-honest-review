// One Line Only: Your Cat's Honest Review of You
// Writes a single line — the honest review a cat would give its human —
// to /output/entry.txt. Deterministic, no network, no file reads.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Five stars for the 3am zoomies, but the staff keeps sleeping through my sold-out shows.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
