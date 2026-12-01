/**
 * Галерея реальных фотографий детского сада.
 *
 * Как добавить фото: положите файлы .jpg / .jpeg / .png / .webp в public/images/gallery/
 * и запустите `npm run dev` или `npm run build` — список обновится автоматически
 * (скрипт scripts/prepare-assets.mjs создаёт data/gallery-manifest.json и WebP-копии).
 * Порядок — по имени файла (01.jpg, 02.jpg, …).
 */
import type { Localized } from "./kindergarten";
import manifest from "./gallery-manifest.json";

export type GalleryPhoto = {
  file: string;
  src: string;
  thumb: string;
  srcSet: string | null;
  width: number | null;
  height: number | null;
  alt: Localized | null;
};

export const galleryPhotos: GalleryPhoto[] = manifest as GalleryPhoto[];

/** Сколько фото на одной «странице» галереи */
export const GALLERY_PAGE_SIZE = { desktop: 6, mobile: 4 } as const;
