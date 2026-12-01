"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY_PAGE_SIZE, type GalleryPhoto } from "@/data/gallery";
import { useLang } from "../LanguageProvider";
import { Dots } from "./Dots";
import { Thumb } from "./Thumb";

const SHAPES = ["rounded-[34px_16px_34px_16px]", "rounded-[16px_34px_16px_34px]", "rounded-[28px]"];

/** Десктоп: компактная сетка 3×2 с переключением страниц — размер не растёт при 30–50 фото */
export function DesktopGallery({ photos, onOpen, altFor }: { photos: GalleryPhoto[]; onOpen: (i: number) => void; altFor: (i: number) => string }) {
  const { t } = useLang();
  const size = GALLERY_PAGE_SIZE.desktop;
  const pages = Math.max(1, Math.ceil(photos.length / size));
  const [page, setPage] = useState(0);
  const current = Math.min(page, pages - 1);
  const start = current * size;
  const slice = photos.slice(start, start + size);
  const rows = photos.length > 3 ? 2 : 1;
  const go = (d: number) => setPage((p) => (Math.min(p, pages - 1) + d + pages) % pages);

  return (
    <div className="hidden lg:block">
      <div className="flex items-center gap-4">
        {pages > 1 && (
          <button type="button" onClick={() => go(-1)} aria-label={t.gallery.prev} className={navBtn}>
            <ChevronLeft className="size-6" aria-hidden="true" />
          </button>
        )}
        <ul key={current} className="grid flex-1 animate-[fade-in_0.45s_ease] grid-cols-3 gap-4 xl:gap-5">
          {Array.from({ length: rows * 3 }, (_, k) => {
            const photo = slice[k];
            const i = start + k;
            return (
              <li key={k} className={`relative aspect-[16/10.5] max-h-[calc((100svh-var(--header-h)-330px)/2)] w-full ${photo ? "" : "invisible"}`}>
                {photo && (
                  <Thumb
                    photo={photo}
                    alt={altFor(i)}
                    label={t.gallery.open(i + 1)}
                    onOpen={() => onOpen(i)}
                    sizes="(min-width: 1280px) 400px, 32vw"
                    className={`h-full ${SHAPES[i % 3]}`}
                  />
                )}
              </li>
            );
          })}
        </ul>
        {pages > 1 && (
          <button type="button" onClick={() => go(1)} aria-label={t.gallery.next} className={navBtn}>
            <ChevronRight className="size-6" aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="mt-4">
        <Dots count={pages} current={current} onSelect={setPage} label={t.gallery.page} />
      </div>
    </div>
  );
}

const navBtn =
  "grid size-12 shrink-0 place-items-center rounded-full bg-white text-grass-deep shadow-[0_5px_0_#a6dd72] ring-2 ring-grass/50 transition-transform hover:-translate-y-0.5 active:translate-y-0";
