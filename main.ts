// Last Slice, One Line — make.fun entry
// The slice speaks: saved for morning, passed over for cereal,
// demoted to the box's emotional support triangle. Two turns, punch last.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Saved for morning at 2 a.m. — morning picked cereal, so now I'm just this box's emotional support triangle.";

if (line.length < 1 || line.length > 140 || !line.trim()) {
  throw new Error("entry must be 1-140 non-blank characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
