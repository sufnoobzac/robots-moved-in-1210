import fs from "node:fs";
import path from "node:path";

// Deterministic entry for make.fun grader (fixed string, no I/O aside from write).
const ENTRY_LINE =
  "The robot coffee maker brews when I walk in; I walk in when the robot coffee maker brews.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), ENTRY_LINE, { encoding: "utf8" });