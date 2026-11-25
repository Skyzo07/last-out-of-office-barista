import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Out of office: my context window now holds exactly one order, and it's 'the usual,' which I have never once gotten right.";

// The grader's sandbox provides /output, but create it if it is missing so
// the write never fails on a fresh machine.
mkdirSync("/output", { recursive: true });

writeFileSync("/output/entry.txt", entry, "utf8");
