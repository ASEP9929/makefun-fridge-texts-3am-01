import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "hey. it's 3am and that bag of spinach you bought to become a new person is soup now. please stop buying hope by the bag.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
