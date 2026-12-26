import { mkdirSync, writeFileSync } from "node:fs";

const line = "At 12% I saw you open Maps, Camera, and your ex's texts at once, so I died before becoming an accomplice.";

if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error("This battery's excuse must fit its tiny final charge: 1-140 non-blank characters.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
