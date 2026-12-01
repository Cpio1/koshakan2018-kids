"use client";

import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryPhoto } from "@/data/gallery";
import { asset, assetSrcSet } from "@/lib/asset";
import { useScrollLock } from "@/lib/scroll";
import { useLang } from "../LanguageProvider";

/**
 * Полноэкранный просмотр: стрелки, свайпы, Escape, блокировка фоновой прокрутки.
 * Рендерится в портал поверх страницы — декоративные персонажи на фоне не перерисовываются.
 */
export function Lightbox({
  photos,
  index,
  onClose,
  onIndex,
  altFor,
}: {
  photos: GalleryPhoto[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
  altFor: (i: number) => string;
}) {
  const { t } = useLang();
  const open = index !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  useScrollLock(open);

  const step = useCallback(
    (d: number) => {
      if (index === null || photos.length < 2) return;
      onIndex((index + d + photos.length) % photos.length);
    },
    [index, photos.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      prev?.focus?.({ preventScroll: true });
    };
  }, [open, onClose, step]);

  // Предзагрузка соседних фото
  useEffect(() => {
    if (index === null || photos.length < 2) return;
    for (const d of [1, -1]) {
      const p = photos[(index + d + photos.length) % photos.length];
      const im = new Image();
      im.src = asset(p.src);
    }
  }, [index, photos]);

  // index задаётся только по клику, поэтому портал создаётся исключительно в браузере
  if (index === null) return null;
  const photo = photos[index];
  if (!photo) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.gallery.dialog}
      className="fixed inset-0 z-[60] flex animate-[fade-in_0.25s_ease] flex-col bg-[#183024]/92 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => {
        const p = e.touches[0];
        touch.current = { x: p.clientX, y: p.clientY };
      }}
      onTouchEnd={(e) => {
        const s = touch.current;
        touch.current = null;
        if (!s) return;
        const p = e.changedTouches[0];
        const dx = p.clientX - s.x;
        const dy = p.clientY - s.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) step(dx < 0 ? 1 : -1);
        else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5) onClose();
      }}
    >
      <div className="flex items-center justify-between px-3 pt-[max(12px,env(safe-area-inset-top))] pb-2 text-white sm:px-5">
        <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-bold tabular-nums" aria-live="polite">
          {index + 1} / {photos.length}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.gallery.close}
          className="grid size-11 place-items-center rounded-full bg-white text-ink shadow-lg transition-transform hover:scale-105"
        >
          <X className="size-6" aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-[max(16px,env(safe-area-inset-bottom))] sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={photo.src}
          src={asset(photo.src)}
          srcSet={assetSrcSet(photo.srcSet)}
          sizes="100vw"
          alt={altFor(index)}
          width={photo.width ?? undefined}
          height={photo.height ?? undefined}
          className="max-h-full max-w-full animate-[fade-in_0.3s_ease] rounded-2xl object-contain shadow-2xl select-none"
          draggable={false}
        />
        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={t.gallery.prev}
              className="absolute left-2 grid size-11 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition-transform hover:scale-105 sm:left-5 sm:size-12"
            >
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={t.gallery.next}
              className="absolute right-2 grid size-11 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition-transform hover:scale-105 sm:right-5 sm:size-12"
            >
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
