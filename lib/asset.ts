/**
 * Добавляет basePath к локальным файлам из public/ (картинки, PDF).
 * Next.js сам добавляет basePath к JS/CSS, но не к обычным <img src="/...">.
 * Внешние ссылки (https://, tel:, #якоря) не изменяются.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  if (!BASE_PATH || !path.startsWith("/") || path.startsWith("//")) return path;
  if (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}

export function assetSrcSet(srcSet: string | null | undefined): string | undefined {
  if (!srcSet) return undefined;
  return srcSet
    .split(",")
    .map((part) => {
      const [url, ...rest] = part.trim().split(/\s+/);
      return [asset(url), ...rest].join(" ");
    })
    .join(", ");
}
