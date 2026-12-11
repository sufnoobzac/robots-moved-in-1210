import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "The cat feeder caught my hand in the kibble and served me a second dinner.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8" });
