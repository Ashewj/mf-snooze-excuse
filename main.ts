// make.fun entry: "Funniest One-Line Excuse for Hitting Snooze"
// Writes a single UTF-8 text file with no trailing newline.
// Run with: node main.ts (Node 22.18+, native TypeScript stripping)

const fs = process.getBuiltinModule("node:fs") as typeof import("node:fs");
const path = process.getBuiltinModule("node:path") as typeof import("node:path");

const ENTRY: string =
  "Five more minutes, alarm: I'm in the middle of a dream where you never go off.";

const entryLength: number = [...ENTRY].length;

if (entryLength === 0) {
  throw new Error("Entry text is empty.");
}

if (entryLength > 200) {
  throw new Error(`Entry text is too long: ${entryLength} characters (max 200).`);
}

const outputPath: string =
  process.platform === "win32" ? "C:\\output\\entry.txt" : "/output/entry.txt";

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, ENTRY, { encoding: "utf8" });
