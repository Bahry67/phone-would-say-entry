// The Funniest Thing Your Phone Would Say — make.fun bounty entry
// Bounty: u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef
// Gate: entry.txt must be UTF-8 text of 1..200 characters.
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ENTRY_TEXT =
  "I hold 4,000 photos of your ceiling and one screenshot you took by accident. Charge me to 100% and we never speak of this again.";

const MAX_CHARACTERS = 200;

function validateEntryText(text) {
  const characterCount = [...text].length;
  if (characterCount < 1) {
    throw new Error("Entry text must contain at least 1 character.");
  }
  if (characterCount > MAX_CHARACTERS) {
    throw new Error(
      `Entry text is ${characterCount} characters, exceeding the ${MAX_CHARACTERS}-character limit.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Entry text must not consist only of whitespace.");
  }
  if (text.includes("\r") || text.includes("\n")) {
    throw new Error("Entry text must be a single line without CR or LF characters.");
  }
  return characterCount;
}

validateEntryText(ENTRY_TEXT);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY_TEXT, "utf8");

console.log(resolve(outputPath));
