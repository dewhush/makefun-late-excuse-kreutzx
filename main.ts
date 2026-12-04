import { writeFileSync, mkdirSync } from "node:fs";

// One Line Only: The Late-for-Work Excuse Contest: a single line, 120 characters or fewer.
const excuseLine = "My alarm did go off — it just filed for divorce from my snooze button and took the morning with it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuseLine, "utf8");
