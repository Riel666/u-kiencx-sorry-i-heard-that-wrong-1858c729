import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry — I heard \"turn off the lights\" as \"order 400 lights.\" They arrive Tuesday, and I have already named them.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_DIR + "/entry.txt", LINE, "utf8");
