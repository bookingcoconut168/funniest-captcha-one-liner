// Funniest CAPTCHA One-Liner — u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
// Writes one line, spoken by a CAPTCHA to a human proving they are not a robot.
// Deterministic: the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You moved your mouse like a human. Suspicious. Please move it like a robot so we can trust you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
