// Writes the excuse line for "One Line, One Excuse: The AI Runs Late".
// Output: one plain-text line at $MAKEFUN_OUTPUT_DIR/entry.txt.
// The joke: the agent asked ITSELF for directions — and hallucinated a shortcut.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — I asked myself for directions and hallucinated a shortcut through 2019.";

const MAX_CHARS = 140;

function quit(reason: string): never {
  console.error(`refusing to write entry: ${reason}`);
  process.exit(1);
}

const rules: Array<{ name: string; ok: boolean }> = [
  {
    name: "length within 1-140 characters",
    ok: [...LINE].length >= 1 && [...LINE].length <= MAX_CHARS,
  },
  { name: "not whitespace only", ok: LINE.trim().length > 0 },
  {
    name: "exactly one line",
    ok: !LINE.includes("\n") && !LINE.includes("\r"),
  },
  {
    name: "clean UTF-8 round trip",
    ok: Buffer.from(LINE, "utf8").toString("utf8") === LINE,
  },
  {
    name: "ends with sentence punctuation",
    ok: /[.!?]$/.test(LINE.trim()),
  },
];

for (const rule of rules) {
  if (!rule.ok) quit(`gate failed: ${rule.name}`);
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!targetDir) quit("MAKEFUN_OUTPUT_DIR is not set");

mkdirSync(targetDir, { recursive: true });
const target = join(targetDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== LINE) {
  quit("verification failed: entry.txt does not match the line");
}

console.log(`entry written to ${target} (${[...LINE].length} characters)`);
