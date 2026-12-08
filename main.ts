// Your Houseplant's One-Line Review of You
// The review, written by the plant itself:
// 412 days of being watered like an apology
// and forgotten like a promise, and still alive.
// Deadpan, because the plant has seen it all.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Day 412: still alive, still judging you. You water me like an apology and forget me like a promise — honestly, the neglect is the most consistent thing about you.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
console.log(outPath);
