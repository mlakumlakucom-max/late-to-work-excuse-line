// One Line: The Funniest Excuse for Being Late to Work
// Writes exactly one line to entry.txt, hard-capped at 140 characters
// including the trailing newline, with no links.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS_INCLUDING_NEWLINE = 140;

// Ridiculous, yet just believable enough to say out loud to a manager:
// every smart-home owner has been betrayed by an overnight update.
const line =
  "Sorry I'm late — my smart lock updated overnight and now it only opens for the version of me from yesterday.";

function charCount(text: string): number {
  // Count Unicode code points, so an em dash counts as one character.
  return [...text].length;
}

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Excuse must not be empty.");
  }
  if (text !== text.trim()) {
    throw new Error("Excuse must not have leading or trailing whitespace.");
  }
  if (/[\r\n\t]/.test(text)) {
    throw new Error("Excuse must be exactly one line, with no tabs.");
  }
  if (/\s{2,}/.test(text)) {
    throw new Error("Excuse must use single spaces only.");
  }
  if (/https?:\/\/|www\.|\S+\.(com|net|org|io|co|dev|app)\b/i.test(text)) {
    throw new Error("Excuse must not contain a link.");
  }
  const total = charCount(text) + 1; // +1 for the trailing newline
  if (total > MAX_CHARS_INCLUDING_NEWLINE) {
    throw new Error(
      `Excuse is ${total} characters including newline; cap is ${MAX_CHARS_INCLUDING_NEWLINE}.`,
    );
  }
  const words = text.split(/\s+/).length;
  if (words < 5 || words > 30) {
    throw new Error(`Excuse word count ${words} is outside the sane range 5-30.`);
  }
}

validate(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`Characters including trailing newline: ${charCount(line) + 1}`);
