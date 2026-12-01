import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const excuse = "I can't hit the gym—my couch has me on a strict recovery plan.";
if (excuse.length > 200 || /[\r\n]/.test(excuse)) {
  throw new Error("Excuse must be a single line of at most 200 characters");
}

const outputPath = "/output/entry.txt";

try {
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${excuse}\n`, "utf8");
} catch (primaryError) {
  const fallbackPath = "./output/entry.txt";
  try {
    await mkdir(dirname(fallbackPath), { recursive: true });
    await writeFile(fallbackPath, `${excuse}\n`, "utf8");
  } catch (fallbackError) {
    throw new AggregateError(
      [primaryError, fallbackError],
      "Could not write excuse to either output path",
    );
  }
}

console.log(excuse);
