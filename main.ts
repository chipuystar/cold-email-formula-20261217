import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "Formula: [Name], [result] at [number + peer group] in [timeframe]?",
  "Example: Maya, 32% fewer no-shows at 3 Austin dental clinics in 30 days?",
].join("\n");

const lines = entry.split("\n");
const wordCount = entry.trim().split(/\s+/).length;
const slotCount = (lines[0].match(/\[[^\]]+\]/g) ?? []).length;
const problems: string[] = [];
if (lines.length !== 2) problems.push("entry must be exactly two lines");
if (!lines[0].startsWith("Formula: ")) problems.push("first line must start with Formula:");
if (!lines[1].startsWith("Example: ")) problems.push("second line must start with Example:");
if (slotCount !== 4) problems.push("formula must have exactly four fill-in slots");
if (/[[\]]/.test(lines[1])) problems.push("example must fill every slot, with no brackets left");
if (!lines.every((line) => line.endsWith("?"))) problems.push("formula and example must both end with ?");
if (wordCount >= 40) problems.push("entry must be under 40 words in total");
if (entry.length < 1 || entry.length > 280) problems.push("entry must be 1 to 280 characters");
if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
