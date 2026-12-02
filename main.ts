// houseplant-complaint-line — make.fun entry for
// "The Houseplant's Complaint, One Line"
// (u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
//
// A thirsty houseplant texts its owner after a week without water.
// The line, chosen by blind pairwise over three candidates: the plant's
// own bottom leaves have started eating the top ones, and the plant is
// unionizing against its owner — one concrete victim (the owner) and one
// specific, escalating harm, with the joke landing on the plant fighting
// back instead of just wilting.
//
// Structural rewrite (v2): the checks are now a validation pipeline of
// small named predicates run by one `validateEntry` function, and the
// line is built from differently segmented parts. Output bytes are
// unchanged from v1 (106 chars, 19 words, no trailing newline).

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 140;
const MAX_WORDS = 20;

// The entry line, built from parts segmented by clause rather than by
// role — byte-identical to the chosen line.
const PARTS = {
  drought: "A week without water",
  cannibalism: " and my bottom leaves have started",
  revolt: " eating the top ones — we're unionizing against you.",
};

const LINE = PARTS.drought + PARTS.cannibalism + PARTS.revolt;

// --- validation pipeline -------------------------------------------------

type Check = (text: string) => string | null;

const isWithinLength: Check = (text) => {
  const chars = [...text].length;
  return chars >= 1 && chars <= MAX_CHARS
    ? null
    : `entry must be 1-${MAX_CHARS} characters, got ${chars}`;
};

const isWithinWordLimit: Check = (text) => {
  const words = countWords(text);
  return words <= MAX_WORDS
    ? null
    : `entry must be at most ${MAX_WORDS} words, got ${words}`;
};

const isNonBlank: Check = (text) =>
  text.trim().length > 0 ? null : "entry must not be only whitespace";

const isSingleLine: Check = (text) =>
  text.includes("\n") ? "entry must not contain a newline" : null;

const CHECKS: Check[] = [
  isWithinLength,
  isWithinWordLimit,
  isNonBlank,
  isSingleLine,
];

function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed === "" ? 0 : trimmed.split(/\s+/).length;
}

function validateEntry(text: string): void {
  for (const check of CHECKS) {
    const problem = check(text);
    if (problem !== null) {
      throw new Error(problem);
    }
  }
}

validateEntry(LINE);

const chars = [...LINE].length;
const words = countWords(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(`words: ${words}`);
console.log(LINE);
