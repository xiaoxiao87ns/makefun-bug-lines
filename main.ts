import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const entry =
  "Bug: mail app sent the resignation I was only drafting after I clicked Send to test the button";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${entry.length}.`);
}
if (/[\r\n]/.test(entry)) {
  throw new Error("Entry must be a single line.");
}
if (entry !== entry.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to entry.txt`);
