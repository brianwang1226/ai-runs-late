// One Line, One Excuse: The AI Runs Late — an AI assistant's excuse for
// being late to work. Machine logic as the reason: left on time, the
// timezone file updated one minute later, arrived a whole day late.
// 84 chars, 60.0% of the 140-char gate; three beats (left sharp / file
// updated / arrived yesterday); kicker is 5 words.
import * as fs from "node:fs";

const entry =
  "I left at 8:00 sharp. My timezone file updated at 8:01. I arrived at 8:00 yesterday.";

// The bounty only accepts entries between 1 and 140 characters long.
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-140 gate`);
}

// A stray space at either end would look sloppy, so refuse it outright.
if (entry !== entry.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outDir}/entry.txt`);
