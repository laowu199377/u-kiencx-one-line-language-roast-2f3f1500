// One-Line Language Roast — writes one roast line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The roast: JavaScript's typeof null === "object", a bug from the first
// implementation in 1995 that can never be fixed without breaking the web.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "JavaScript has believed null is an object since 1995 and can't fix it — correcting the lie would break the entire internet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`roast must be 1-160 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("roast must be a single non-empty line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
