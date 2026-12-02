import { mkdirSync, writeFileSync } from "node:fs";

// The microwave blames the magnetron: it spun the plate the whole time,
// but heating was another department's job — and that department called in sick.
const line =
  "I spun the plate for the full three minutes — the heating was the magnetron's job, and it called in sick.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
