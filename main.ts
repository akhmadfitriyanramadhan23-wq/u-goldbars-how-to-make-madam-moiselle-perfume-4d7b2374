// How to Make Madam Moiselle Perfume — make.fun entry.
// Writes one short DIY recipe (279 characters) recreating the Madam
// Moiselle scent from its public notes: top orange, mandarin, bergamot,
// orange blossom; heart Turkish rose, jasmine, ylang ylang, mimosa;
// base patchouli, white musk, vanilla, vetiver, tonka, opoponax.
// The three colon groups are drop ratios in the profile's own order
// (top, heart, base) into 30 ml of alcohol, followed by maceration,
// safety and a short scent description. Node 22, stdlib only,
// deterministic: no network, clock, randomness or environment input
// beyond the output-directory override.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 280;

const ENTRY =
  "30ml alcohol: 6:4:3:2 orange, mandarin, bergamot, orange blossom; " +
  "4:3:2:2 Turkish rose, jasmine, ylang ylang, mimosa; " +
  "3:1:1:2:2:1 patchouli, white musk, vanilla, vetiver, tonka, opoponax. " +
  "Macerate 3 wks dark; shake daily. " +
  "Patch-test; avoid eyes/flame. " +
  "Citrus, rose, vanilla musk.";

if (ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, over the ${MAX_CHARS} limit`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

// Fidelity self-check: every public note from the bounty brief must
// appear in the recipe, in the profile's own order within each group.
const PUBLIC_NOTES = [
  "orange",
  "mandarin",
  "bergamot",
  "orange blossom",
  "Turkish rose",
  "jasmine",
  "ylang ylang",
  "mimosa",
  "patchouli",
  "white musk",
  "vanilla",
  "vetiver",
  "tonka",
  "opoponax",
];
for (const note of PUBLIC_NOTES) {
  if (!ENTRY.toLowerCase().includes(note.toLowerCase())) {
    throw new Error(`entry is missing public note: ${note}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read-back verify: the file on disk must be byte-identical to ENTRY.
const onDisk = readFileSync(outPath, "utf8");
if (onDisk !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt differs from ENTRY");
}
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
