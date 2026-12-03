/**
 * Name the Final Boss — "The Pale Verdict".
 *
 * A final boss name that lands like a sentence being passed: "verdict"
 * carries finality and judgement, the last word of a trial, while "pale"
 * drains it of warmth — the colour of something already dead. Three words,
 * no familiar fantasy name-parts, and it reads as a title card the moment
 * the fight begins: the last thing the game has to say to you.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TITLE_WORDS = ["The", "Pale", "Verdict"];
const ENTRY = TITLE_WORDS.join(" ");

// The bounty gate: a name of 1–60 non-blank UTF-8 characters.
if (ENTRY.trim().length === 0 || [...ENTRY].length > 60) {
  throw new Error(`invalid boss name: ${JSON.stringify(ENTRY)}`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf-8");
console.log(`wrote ${outPath} (${[...ENTRY].length} characters)`);
