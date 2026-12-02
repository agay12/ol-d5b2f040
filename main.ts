import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Release notes from real life, v29.0 (me): added a graying beard and strong opinions about aircon. Fixed nothing - bugs are features now. Known issues: wakes at 3AM replaying 2009, back pain on patch Tuesdays. Deprecated: knees.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY_TEXT, "utf8");
console.log("wrote " + target + " (" + ENTRY_TEXT.length + " chars)");
