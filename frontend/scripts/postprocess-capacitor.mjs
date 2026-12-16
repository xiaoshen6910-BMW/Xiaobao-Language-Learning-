import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const chunksDir = join(root, "out", "_next", "static", "chunks");

function flattenLayers(css) {
  let result = "";
  let cursor = 0;

  while (cursor < css.length) {
    const nextLayer = css.indexOf("@layer", cursor);
    if (nextLayer === -1) {
      result += css.slice(cursor);
      break;
    }

    result += css.slice(cursor, nextLayer);
    const braceIndex = css.indexOf("{", nextLayer);
    const semicolonIndex = css.indexOf(";", nextLayer);

    if (braceIndex === -1 && semicolonIndex === -1) {
      result += css.slice(nextLayer);
      break;
    }
    if (semicolonIndex !== -1 && (braceIndex === -1 || semicolonIndex < braceIndex)) {
      cursor = semicolonIndex + 1;
      continue;
    }

    let depth = 0;
    let index = braceIndex;
    let quote = null;
    let inComment = false;

    for (; index < css.length; index += 1) {
      const char = css[index];
      const next = css[index + 1];
      if (inComment) {
        if (char === "*" && next === "/") {
          inComment = false;
          index += 1;
        }
        continue;
      }
      if (quote) {
        if (char === "\\") {
          index += 1;
        } else if (char === quote) {
          quote = null;
        }
        continue;
      }
      if (char === "/" && next === "*") {
        inComment = true;
        index += 1;
        continue;
      }
      if (char === '"' || char === "'") {
        quote = char;
        continue;
      }
      if (char === "{") {
        depth += 1;
      } else if (char === "}") {
        depth -= 1;
        if (depth === 0) {
          break;
        }
      }
    }

    const inner = css.slice(braceIndex + 1, index);
    result += flattenLayers(inner);
    cursor = index + 1;
  }

  return result;
}

function addViewportUnitFallbacks(css) {
  return css.replace(
    /(\b(?:max-|min-)?height)\s*:\s*([0-9.]+)dvh\b/g,
    (_match, property, value) => `${property}:${value}vh;${property}:${value}dvh`,
  );
}

const cssFiles = readdirSync(chunksDir).filter((name) => name.endsWith(".css"));
if (cssFiles.length === 0) {
  throw new Error("No exported CSS files found in out/_next/static/chunks");
}

for (const file of cssFiles) {
  const filePath = join(chunksDir, file);
  const original = readFileSync(filePath, "utf8");
  const processed = addViewportUnitFallbacks(flattenLayers(original));
  if (processed.includes("@layer")) {
    throw new Error(`Failed to flatten @layer rules in ${file}`);
  }
  if (!processed.includes("--app-bg") || !processed.includes(".topbar")) {
    throw new Error(`Exported CSS sanity check failed for ${file}`);
  }
  writeFileSync(filePath, processed);
  console.log(
    `Postprocessed ${file}: ${original.length} -> ${processed.length} bytes (layers flattened)`,
  );
}
