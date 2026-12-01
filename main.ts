// Pitch a Game in One Line — entry program.
// Writes the one-line game pitch to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "TOASTMASTER'S TONGS - Pluck pauses from wedding speeches with tongs; catch a groom's swallowed word before it hits the cake.";

// Gate: the pitch must be 1-140 characters (currently 124). Fail loudly if it ever drifts.
if (LINE.length < 1 || LINE.length > 140) {
  console.error(`pitch is ${LINE.length} characters, must be 1-140`);
  process.exit(1);
}

const outDir = "/output";

try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // /output is mounted by the grader; a read-only mkdir failure is fine.
}

try {
  writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
} catch (err) {
  console.error("failed to write entry.txt:", err);
  process.exit(1);
}
