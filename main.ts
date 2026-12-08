import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Recalculating… in 1,450 kilometres, turn left at Zagreb — your friend is still waiting at Brussels-North station.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n");
console.log(line);
