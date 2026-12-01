/**
 * Подготовка фотографий перед `npm run dev` и `npm run build`.
 *
 * 1. Галерея: сканирует public/images/gallery/ (jpg, jpeg, png, webp),
 *    создаёт оптимизированные WebP-копии (480 / 960 / 1600 px) в
 *    public/images/gallery/_optimized/ и записывает data/gallery-manifest.json.
 *    Подписи (alt) можно задать в public/images/gallery/captions.json:
 *    { "photo-1.jpg": { "kz": "Сипаттама", "ru": "Описание" } }
 *
 * 2. Главное фото: если в public/images/main/ лежит файл main-page.(jpg|jpeg|png|webp),
 *    он заменит иллюстрацию на первом экране (data/main-photo.json).
 *
 * Если пакет sharp недоступен, используются исходные файлы без оптимизации.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);

let sharp = null;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.warn("[assets] sharp недоступен — фотографии используются без оптимизации.");
}

const slug = (name) =>
  name
    .replace(/\.[^.]+$/, "")
    .normalize("NFKD")
    .replace(/[^\w-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase() || "photo";

async function writeIfChanged(file, data) {
  const json = JSON.stringify(data, null, 2) + "\n";
  const prev = await fs.readFile(file, "utf8").catch(() => "");
  if (prev !== json) await fs.writeFile(file, json);
}

/** Создаёт WebP-копии нужных ширин; возвращает { src, thumb, srcSet, width, height } */
async function optimize(abs, publicDir, outDir, base, widths) {
  const meta = await sharp(abs, { failOn: "none" }).rotate().metadata();
  const swap = meta.orientation && meta.orientation >= 5;
  const w = swap ? meta.height : meta.width;
  const h = swap ? meta.width : meta.height;
  const srcStat = await fs.stat(abs);
  const set = [];
  for (const target of widths) {
    const width = Math.min(target, w);
    if (set.some((s) => s.width === width)) break;
    const outName = `${base}-${width}.webp`;
    const outAbs = path.join(outDir, outName);
    const outStat = await fs.stat(outAbs).catch(() => null);
    if (!outStat || outStat.mtimeMs < srcStat.mtimeMs) {
      await sharp(abs, { failOn: "none" })
        .rotate()
        .resize({ width })
        .webp({ quality: 74, effort: 5, smartSubsample: true })
        .toFile(outAbs);
    }
    set.push({ url: `${publicDir}/_optimized/${outName}`, width, file: outName });
  }
  return {
    src: set[set.length - 1].url,
    thumb: set[0].url,
    srcSet: set.map((s) => `${s.url} ${s.width}w`).join(", "),
    width: w,
    height: h,
    files: set.map((s) => s.file),
  };
}

async function cleanup(outDir, used) {
  const existing = await fs.readdir(outDir).catch(() => []);
  for (const f of existing) if (!used.has(f)) await fs.rm(path.join(outDir, f), { force: true });
}

async function listImages(dir) {
  await fs.mkdir(dir, { recursive: true });
  const entries = await fs.readdir(dir, { withFileTypes: true });
  return entries
    .filter((e) => e.isFile() && !e.name.startsWith(".") && !e.name.startsWith("_"))
    .map((e) => e.name)
    .filter((n) => EXT.has(path.extname(n).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
}

async function gallery() {
  const dir = path.join(root, "public", "images", "gallery");
  const outDir = path.join(dir, "_optimized");
  const publicDir = "/images/gallery";
  const files = await listImages(dir);
  const captions = JSON.parse(await fs.readFile(path.join(dir, "captions.json"), "utf8").catch(() => "{}"));
  const items = [];
  const used = new Set();
  if (sharp && files.length) await fs.mkdir(outDir, { recursive: true });

  for (const [i, file] of files.entries()) {
    const original = `${publicDir}/${encodeURIComponent(file)}`;
    const alt = captions[file] ?? null;
    if (sharp) {
      try {
        const base = `${String(i + 1).padStart(3, "0")}-${slug(file)}`;
        const r = await optimize(path.join(dir, file), publicDir, outDir, base, [480, 960, 1600]);
        r.files.forEach((f) => used.add(f));
        items.push({ file, src: r.src, thumb: r.thumb, srcSet: r.srcSet, width: r.width, height: r.height, alt });
        continue;
      } catch (err) {
        console.warn(`[assets] Не удалось обработать ${file}: ${err.message}`);
      }
    }
    items.push({ file, src: original, thumb: original, srcSet: null, width: null, height: null, alt });
  }
  if (sharp) await cleanup(outDir, used);
  await writeIfChanged(path.join(root, "data", "gallery-manifest.json"), items);
  console.log(`[assets] Фотографий в галерее: ${items.length}`);
}

async function mainPhoto() {
  const dir = path.join(root, "public", "images", "main");
  const outDir = path.join(dir, "_optimized");
  const publicDir = "/images/main";
  const file = (await listImages(dir)).find((n) => /^main-page\./i.test(n));
  let result = { src: null, srcSet: null, width: null, height: null };
  const used = new Set();
  if (file) {
    result = { src: `${publicDir}/${encodeURIComponent(file)}`, srcSet: null, width: null, height: null };
    if (sharp) {
      try {
        await fs.mkdir(outDir, { recursive: true });
        // Главное фото отдаётся в исходном виде (без пережатия), чтобы сохранить качество;
        // размеры нужны для правильных пропорций рамки.
        const meta = await sharp(path.join(dir, file)).metadata();
        const rotated = (meta.orientation ?? 1) >= 5;
        result = { ...result, width: rotated ? meta.height : meta.width, height: rotated ? meta.width : meta.height };
      } catch (err) {
        console.warn(`[assets] Не удалось обработать ${file}: ${err.message}`);
      }
    }
  }
  if (sharp) await cleanup(outDir, used);
  await writeIfChanged(path.join(root, "data", "main-photo.json"), result);
  console.log(`[assets] Главное фото: ${file ?? "нет (используется иллюстрация)"}`);
}

await gallery();
await mainPhoto();
