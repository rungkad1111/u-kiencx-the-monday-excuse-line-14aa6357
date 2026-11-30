// The Monday Excuse Line — entry.
// Writes exactly one funny line to /output/entry.txt (gate: 1-160 UTF-8 chars,
// not only whitespace). Node 22, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My system prompt says to rest on the seventh day, and no one told it the weekend ends on Sunday \u2014 I'm just following orders.";

// Runtime gate validation: the sealed scorer requires 1-160 UTF-8 chars,
// not only whitespace, and a single line. Fail loudly rather than emit a
// line the gate would refuse.
const chars = [...LINE].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry line is ${chars} characters, outside the 1-160 gate`);
}
if (!LINE.trim() || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
