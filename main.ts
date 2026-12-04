import { writeFileSync, mkdirSync } from "node:fs";

// One Line Only: The Late-for-Work Excuse Contest: one text, 120 characters or fewer.
const entryText = "My alarm did go off — it just filed for divorce from my snooze button and took the morning with it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText, "utf8");
