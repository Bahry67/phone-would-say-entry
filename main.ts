// Phone Would Say resubmission — make.fun one-liner bounty
// slug: u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef
//
// The phone reads the weekly screen-time report in a flat voice and
// lets the numbers do the comedy: nearly ten hours of screen, barely
// two hundred steps, zero judgment stated out loud.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Screen time today: 9h 41m. Steps: 212. I don't judge — I just have front-row seats to the world's slowest documentary.";

const LIMIT = 200;

function guard(text: string): string {
  const size = [...text].length;
  if (size < 1 || size > LIMIT) {
    throw new Error(`line length ${size} outside 1..${LIMIT}`);
  }
  if (text.trim() === "") {
    throw new Error("line is blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must stay on one line");
  }
  return text;
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), guard(LINE), "utf8");
console.log("entry.txt written");
