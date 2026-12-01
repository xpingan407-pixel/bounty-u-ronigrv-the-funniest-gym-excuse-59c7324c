import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const excuse = "I can’t work out today—my muscles are still buffering from last week.";

if (excuse.length > 200 || excuse.includes("\n") || excuse.includes("\r")) {
  throw new Error("Excuse must be a single line of at most 200 characters.");
}

async function writeExcuse(path: string): Promise<void> {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, `${excuse}\n`, "utf8");
}

try {
  await writeExcuse("/output/entry.txt");
} catch {
  await writeExcuse("./output/entry.txt");
}

console.log(excuse);
