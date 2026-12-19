import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;

// The smart fridge's message to the family group chat after the fourth 2 AM door opening.
const LINE =
  "Fourth door opening since 2 AM and you're hoping the leftovers changed. I'm a fridge, not a magician, and the broccoli knows it.";

function validate(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 1) throw new Error("entry is empty");
  if ([...trimmed].length > MAX_CHARS) throw new Error(`entry too long: ${[...trimmed].length}`);
  return trimmed;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), validate(LINE), "utf8");
