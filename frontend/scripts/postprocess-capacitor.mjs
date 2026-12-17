import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "out");
const chunksDir = join(outDir, "_next", "static", "chunks");

const legacyPolyfillSource = `(function () {
  if (typeof window === "undefined") return;
  if (typeof globalThis === "undefined") window.globalThis = window;
  if (!Object.fromEntries) {
    Object.fromEntries = function (iterable) {
      if (iterable == null) throw new TypeError("Object.fromEntries requires an iterable");
      var result = {};
      var items = Array.from(iterable);
      for (var i = 0; i < items.length; i += 1) {
        result[items[i][0]] = items[i][1];
      }
      return result;
    };
  }
  if (!Array.prototype.at) {
    Array.prototype.at = function (index) {
      var i = Math.trunc(index) || 0;
      if (i < 0) i += this.length;
      return i < 0 || i >= this.length ? undefined : this[i];
    };
  }
  if (!Array.prototype.flat) {
    Array.prototype.flat = function (depth) {
      var maxDepth = depth === undefined ? 1 : Number(depth);
      var result = [];
      var flatten = function (array, currentDepth) {
        for (var i = 0; i < array.length; i += 1) {
          if (i in array) {
            var item = array[i];
            if (Array.isArray(item) && currentDepth < maxDepth) {
              flatten(item, currentDepth + 1);
            } else {
              result.push(item);
            }
          }
        }
      };
      flatten(this, 0);
      return result;
    };
  }
  if (!Array.prototype.flatMap) {
    Array.prototype.flatMap = function (callback, thisArg) {
      return this.map(callback, thisArg).flat();
    };
  }
  if (!Object.hasOwn) {
    Object.hasOwn = function (object, key) {
      if (object == null) throw new TypeError("Cannot convert undefined or null to object");
      return Object.prototype.hasOwnProperty.call(Object(object), key);
    };
  }
  if (typeof URL !== "undefined" && !URL.canParse) {
    URL.canParse = function (url, base) {
      try {
        new URL(url, base);
        return true;
      } catch (_) {
        return false;
      }
    };
  }
  if (!Promise.allSettled) {
    Promise.allSettled = function (iterable) {
      return Promise.all(Array.from(iterable).map(function (item) {
        return Promise.resolve(item).then(
          function (value) { return { status: "fulfilled", value: value }; },
          function (reason) { return { status: "rejected", reason: reason }; }
        );
      }));
    };
  }
  if (!String.prototype.replaceAll) {
    String.prototype.replaceAll = function (search, replacement) {
      if (search instanceof RegExp) {
        if (!search.global) throw new TypeError("replaceAll must be called with a global RegExp");
        return this.replace(search, replacement);
      }
      return this.split(String(search)).join(String(replacement));
    };
  }
  if (!String.prototype.trimStart) {
    String.prototype.trimStart = function () {
      return String(this).replace(/^[\\s\\uFEFF\\xA0]+/, "");
    };
  }
  if (!String.prototype.trimEnd) {
    String.prototype.trimEnd = function () {
      return String(this).replace(/[\\s\\uFEFF\\xA0]+$/, "");
    };
  }
  if (!String.prototype.matchAll) {
    String.prototype.matchAll = function (regexp) {
      var source = regexp instanceof RegExp ? regexp : new RegExp(String(regexp), "g");
      if (!source.global) throw new TypeError("matchAll requires a global RegExp");
      var flags = source.flags;
      if (flags === undefined) {
        flags = (source.ignoreCase ? "i" : "") + (source.multiline ? "m" : "") + "g";
      }
      var clone = new RegExp(source.source, flags.indexOf("g") === -1 ? flags + "g" : flags);
      var input = String(this);
      var results = [];
      var match;
      while ((match = clone.exec(input)) !== null) {
        if (match[0] === "") clone.lastIndex += 1;
        results.push(match);
      }
      return results[Symbol.iterator]();
    };
  }
  if (!Promise.prototype.finally) {
    Promise.prototype.finally = function (callback) {
      var Constructor = this.constructor || Promise;
      return this.then(
        function (value) {
          return Constructor.resolve(callback()).then(function () { return value; });
        },
        function (reason) {
          return Constructor.resolve(callback()).then(function () { throw reason; });
        }
      );
    };
  }
  if (typeof Symbol !== "undefined" && !Symbol.asyncIterator) {
    Symbol.asyncIterator = Symbol("Symbol.asyncIterator");
  }
  if (typeof Symbol !== "undefined" && !("description" in Symbol.prototype)) {
    Object.defineProperty(Symbol.prototype, "description", {
      configurable: true,
      get: function () {
        var match = /\\(([^)]*)\\)/.exec(this.toString());
        return match ? match[1] : undefined;
      },
    });
  }
  if (typeof Element !== "undefined" && !Element.prototype.scrollTo) {
    Element.prototype.scrollTo = function (x, y) {
      if (x && typeof x === "object") {
        if (typeof x.left === "number") this.scrollLeft = x.left;
        if (typeof x.top === "number") this.scrollTop = x.top;
      } else {
        if (typeof x === "number") this.scrollLeft = x;
        if (typeof y === "number") this.scrollTop = y;
      }
    };
  }
  if (typeof queueMicrotask === "undefined") {
    window.queueMicrotask = function (callback) {
      Promise.resolve().then(callback);
    };
  }
})();`;

function listHtmlFiles(directory) {
  const files = [];
  for (const entry of readdirSync(directory)) {
    if (entry === "_next") continue;
    const fullPath = join(directory, entry);
    const stats = statSync(fullPath);
    if (stats.isDirectory()) {
      files.push(...listHtmlFiles(fullPath));
    } else if (entry.endsWith(".html")) {
      files.push(fullPath);
    }
  }
  return files;
}

function injectLegacyPolyfills(html) {
  if (html.includes('id="legacy-polyfills"')) {
    return html;
  }
  const headMatch = /<head[^>]*>/i.exec(html);
  if (!headMatch || headMatch.index === undefined) {
    return html;
  }
  const insertAt = headMatch.index + headMatch[0].length;
  const script = `<script id="legacy-polyfills">${legacyPolyfillSource}</script>`;
  return `${html.slice(0, insertAt)}${script}${html.slice(insertAt)}`;
}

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

const htmlFiles = listHtmlFiles(outDir);
if (htmlFiles.length === 0) {
  throw new Error("No exported HTML files found in out/");
}
for (const htmlFile of htmlFiles) {
  const original = readFileSync(htmlFile, "utf8");
  const processed = injectLegacyPolyfills(original);
  const polyfillIndex = processed.indexOf('<script id="legacy-polyfills">');
  const firstScriptIndex = processed.search(/<script\b/i);
  if (polyfillIndex === -1 || polyfillIndex !== firstScriptIndex) {
    throw new Error(`Legacy polyfill injection failed for ${htmlFile}`);
  }
  writeFileSync(htmlFile, processed);
  console.log(`Injected legacy polyfills into ${htmlFile.slice(outDir.length + 1)}`);
}
