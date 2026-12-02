// Pitch the 1 kg High-Protein Pizza — make.fun bounty entry.
//
// The entry is one short written pitch for a 1 kg high-protein pizza,
// arguing in plain words why a cook should bake it. This program writes
// that pitch to /output/entry.txt, where a sealed scorer checks it is
// UTF-8 text of 1 to 600 characters, and make.fun's house judge compares it
// pairwise against the other pitches on how concrete the protein is, how
// craveable the eating sounds and how practical it is for an ordinary cook.
//
// The pitch itself: a kilo of pizza carrying over 100g of protein, with the
// protein built into the dough itself — 200g of Greek yoghurt in a 300g
// flour base — plus mozzarella, chicken breast and parmesan on top, baked
// in a home oven at 240°C. It eats like a proper pizza because it is one:
// the protein is in the dough and the toppings, not bolted on afterwards.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The pitch. No trailing newline in the file.
const ENTRY = `One kilo of pizza, over 100g of protein, zero compromise. The dough is 300g strong bread flour and 200g Greek yoghurt — the yoghurt is the quiet protein bomb. Top with 150g passata, 200g part-skim mozzarella, 150g sliced chicken breast and a snowfall of parmesan. Bake at 240°C for 12 minutes until the crust blisters and the cheese bubbles. It eats like a proper pizza — crisp base, molten cheese, real toppings — because it is one: the protein is built into the dough and the toppings, not bolted on afterwards. One tray, one kilo, dinner for two or lunch for one very committed person.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 600 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// Second guard: the pitch must stay on its subject — a 1 kg high-protein
// pizza — with concrete protein ingredients and amounts and a home-oven
// bake, so the program checks those are all present.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 600) {
    throw new Error(`Entry must be 1-600 characters, got ${chars}.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only white space.");
  }
  for (const needed of ["pizza", "protein", "Greek yoghurt", "mozzarella", "chicken", "240"]) {
    if (!text.toLowerCase().includes(needed.toLowerCase())) {
      throw new Error(`Entry is missing its ${needed} detail.`);
    }
  }
  if (!/1\s?kg|kilo/i.test(text)) {
    throw new Error("Entry must state the 1 kg size.");
  }
  for (const amount of ["300g", "200g", "150g"]) {
    if (!text.includes(amount)) {
      throw new Error(`Entry is missing its ${amount} amount.`);
    }
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// (or MAKEFUN_OUTPUT_DIR) only exists so the entry can be tested locally
// without that sandbox.
const OUTPUT_PATH =
  process.env.MAKEFUN_OUTPUT ??
  (process.env.MAKEFUN_OUTPUT_DIR
    ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt");

function main(): void {
  validate(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`Wrote ${[...ENTRY].length} characters to ${OUTPUT_PATH}`);
}

main();
