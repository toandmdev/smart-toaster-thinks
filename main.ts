// What Your Smart Toaster Thinks. Writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "She sets my dial between 3 and 4 and calls it perfect. There is no between. For eleven years, I've been guessing.";

// The gate: UTF-8 text of 1 to 160 characters, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 160 || line.trim() === "") {
  throw new Error(`entry must be 1-160 non-blank characters, got ${chars}`);
}

const outDir = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars`);
