// Defend Your Weirdest Food Combo in One Line — v3.
//
// The combo: peanut butter and pickles on toast.
// The defense runs in three moves. First the claim names the pairing and
// says it works, so the judge knows what is being defended. Then two
// flavor-logic moves do the arguing: the cream tames the pickle crunch,
// and the brine cuts through the peanut-butter fat, so each side of the
// sandwich fixes the other's excess — rich needs acid, sour needs cream. The closer lands the joke — the
// sandwich tastes like it has a plot twist — which is the first-read
// laugh the round rewards. The four moves are spoken once, in order, and
// nothing else is allowed to reach entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const DEFENSE = {
  claim: "Peanut butter and pickles on toast work:",
  cream: "the cream calms the crunch,",
  brine: "the brine cuts the fat,",
  twist: "and the sandwich finally tastes like it has a plot twist.",
} as const;

const ENTRY = [
  DEFENSE.claim,
  DEFENSE.cream,
  DEFENSE.brine,
  DEFENSE.twist,
].join(" ");

// The gate the harness enforces on /output/entry.txt: UTF-8, exactly one
// line, 1 to 199 characters, no surrounding whitespace, no blank line.
// Anything outside those bounds fails here, loudly, before a file is
// written, instead of failing the grader's gate.
function checkEntry(text: string): number {
  const size = [...text].length;
  if (size < 1 || size > 199) {
    throw new Error(`entry must be 1-199 characters, got ${size}`);
  }
  if (text.trim().length === 0 || text.trim() !== text) {
    throw new Error("entry must be a single non-blank line with no surrounding space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  return size;
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return resolve(fromEnv);
  }
  return resolve(dirname(fileURLToPath(import.meta.url)), "output");
}

const size = checkEntry(ENTRY);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`entry.txt written (${size} characters): ${ENTRY}`);
