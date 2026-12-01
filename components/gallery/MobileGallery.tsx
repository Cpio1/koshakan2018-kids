"use client";

import { useEffect, useRef, useState } from "react";
import { GALLERY_PAGE_SIZE, type GalleryPhoto } from "@/data/gallery";
import { useLang } from "../LanguageProvider";
import { Dots } from "./Dots";
import { FRAME_SHAPES, Thumb } from "./Thumb";

/** Мобильная версия: страницы 2×2, листаются свайпом (scroll-snap), с индикаторами */
export function MobileGallery({ photos, onOpen, altFor }: { photos: GalleryPhoto[]; onOpen: (i: number) => void; altFor: (i: number) => string }) {
  const { t } = useLang();
  const size = GALLERY_PAGE_SIZE.mobile;
  const pages = Math.max(1, Math.ceil(photos.length / size));
  const [page, setPage] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const cols = photos.length === 1 ? 1 : 2;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setPage(Math.round(el.scrollLeft / Math.max(1, el.clientWidth))));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const select = (i: number) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: i * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="lg:hidden">
      <div
        ref={track}
        className="no-scrollbar -mx-1.5 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain py-2"
        aria-roledescription="carousel"
      >
        {Array.from({ length: pages }, (_, p) => (
          <ul
            key={p}
            className={`grid w-full shrink-0 snap-start snap-always gap-2.5 px-1.5 sm:gap-4 ${cols === 2 ? "grid-cols-2" : "grid-cols-1"}`}
            aria-label={t.gallery.page(p + 1)}
          >
            {photos.slice(p * size, p * size + size).map((photo, k) => {
              const i = p * size + k;
              return (
                <li key={photo.file} className="relative aspect-square max-h-[calc((100svh-var(--header-h)-210px)/2)] w-full">
                  <Thumb
                    photo={photo}
                    alt={altFor(i)}
                    label={t.gallery.open(i + 1)}
                    onOpen={() => onOpen(i)}
                    sizes="50vw"
                    shape={FRAME_SHAPES[i % FRAME_SHAPES.length]}
                    className="h-full"
                  />
                </li>
              );
            })}
          </ul>
        ))}
      </div>
      <div className="mt-2">
        <Dots count={pages} current={Math.min(page, pages - 1)} onSelect={select} label={t.gallery.page} />
      </div>
    </div>
  );
}
