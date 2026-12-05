import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "My router works perfectly in exactly one corner of the flat — the corner I never sit in — and drops the second anything I actually care about starts loading.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
/* One line, no mercy: the router's only good corner is the one nobody sits in. */
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
