import fs from "node:fs";
import path from "node:path";

// Deterministic entry for make.fun grader (fixed string, no I/O aside from write).
const ENTRY_LINE =
  "I pressed lobby on the elevator; it opened on parking because the building robot had already clocked me out.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), ENTRY_LINE, { encoding: "utf8" });