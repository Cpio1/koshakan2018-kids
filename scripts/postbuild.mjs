/** После `next build`: добавляет out/.nojekyll (нужен GitHub Pages для папки _next). */
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "out");
try {
  await fs.access(path.join(out, "index.html"));
  await fs.writeFile(path.join(out, ".nojekyll"), "");
  console.log("[postbuild] out/.nojekyll создан");
} catch {
  console.warn("[postbuild] out/index.html не найден — пропуск");
}
