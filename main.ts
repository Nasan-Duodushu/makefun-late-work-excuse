// Funniest Excuse for Being Late — bureaucracy between head and body.
// Revised: bus as approving authority lands the final beat.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse = [
  "I was on time in my head;",
  "unfortunately my body filed for an extension",
  "and the bus approved it.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse);
console.log(excuse.length, excuse);
