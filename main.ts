import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Recalculating… in 1,450 kilometres, turn left in Zagreb — your friend has been waiting at Brussels-North station since Saturday.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n");
console.log(line);
