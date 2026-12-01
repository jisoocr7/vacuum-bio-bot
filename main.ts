import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Robot Vacuum Dating Bio — u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
// One line, vacuum-voiced, punch at the end. No network, no clock, deterministic.
const LINE =
  "I bump into walls, eat socks, and lose every fight with stairs — but I'll cross your whole apartment just to end up at your feet.";

// Gate: the bio must be a single non-blank line within the 1–160 char limit.
if (LINE.trim().length === 0 || LINE.length < 1 || LINE.length > 160) {
  throw new Error(`Bio length ${LINE.length} is outside 1–160 chars`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Bio must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
