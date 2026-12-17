import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "In my defense, you set three alarms and negotiated with all of them; I merely provided the venue for the talks.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
