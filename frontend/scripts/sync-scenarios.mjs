import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const frontendRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = join(frontendRoot, "..", "backend", "config", "scenarios.json");
const targetPath = join(frontendRoot, "data", "scenarios.json");

const raw = await readFile(sourcePath, "utf8");
const parsed = JSON.parse(raw);
if (!Array.isArray(parsed.scenarios) || parsed.scenarios.length === 0) {
  throw new Error(`Invalid scenario catalog: ${sourcePath}`);
}

await mkdir(dirname(targetPath), { recursive: true });
await writeFile(targetPath, `${JSON.stringify(parsed, null, 2)}\n`, "utf8");
console.log(
  `Synced ${parsed.scenarios.length} scenarios -> ${targetPath}`,
);
