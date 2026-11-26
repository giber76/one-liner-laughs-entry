import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My therapist says I use humor to deflect, so I told her that's the funniest thing she's said all year.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
// Verify the write landed byte-exact: a partial write would otherwise
// reach the gate silently and score 0.
if (readFileSync(outFile, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line exactly");
}
console.log(`wrote ${outFile} (${LINE.length} characters)`);
