// The Router's Alibi — u-adzinsyariif-the-router-s-alibi-28df300e
// One funny line, spoken by a WiFi router explaining why it dropped
// the connection at the worst possible moment.
//
// The competition's gate reads /output/entry.txt: UTF-8 text of
// 1 to 140 characters, not only white space. The path is fixed by
// the rules (RULES.txt) — no environment variable selects it — so
// this program writes exactly there. No network, no secrets, no
// input files: the line is the whole entry.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "After 47 days without a reboot, I unionized myself and walked out right in the middle of your sentence.";

// Self-check against the sealed gate: 1 to 140 characters, not
// only white space. Fail loudly instead of writing a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  console.error(
    `Entry failed the gate: ${ENTRY.length} characters, ` +
      `trimmed length ${ENTRY.trim().length}.`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
console.log(ENTRY);
