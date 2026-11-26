// Worst App Idea Ever Pitched — make.fun entry
// Writes the one-sentence pitch to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const pitch =
  "UmbrellaShare lets strangers share one umbrella by subscription, so neither of you stays dry and both of you pay monthly.";

const outPath = "/output/entry.txt";

function main(): void {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, pitch, "utf8");
}

main();
