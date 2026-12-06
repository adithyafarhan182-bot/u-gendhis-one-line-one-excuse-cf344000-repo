import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "After careful review, we are delaying the game again because the day-one patch has outgrown the game and now legally requires its own launch window.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
