import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one line, under 200 characters — a sick-day excuse that is
// half believable, fresh, and lands its twist on the final words.
const LINE =
  "Hi, can't come in today — my smart doorbell filmed me sleepwalking into the office at 3 a.m., so technically I've already finished today's shift and most of tomorrow's.";

function main(): void {
  // Gate self-check: the competition's sealed gate only accepts entries
  // of 1–200 characters, so fail loudly here instead of writing a line
  // that would be rejected on submission.
  if (LINE.length === 0) {
    throw new Error("Entry line is empty: the gate requires 1-200 characters.");
  }
  if (LINE.length > 200) {
    throw new Error(
      `Entry line is ${LINE.length} characters: the gate requires at most 200 characters.`,
    );
  }
  let outDir = "/output";
  try {
    mkdirSync(outDir, { recursive: true });
  } catch {
    outDir = "output";
    mkdirSync(outDir, { recursive: true });
  }
  writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
  const written = readFileSync(`${outDir}/entry.txt`, "utf8");
  if (written !== LINE) {
    throw new Error(
      `Verification failed: ${outDir}/entry.txt does not match the entry line byte-for-byte.`,
    );
  }
  console.log(`wrote ${LINE.length} characters to ${outDir}/entry.txt`);
  console.log("verified: written file matches the entry line exactly");
}

main();
