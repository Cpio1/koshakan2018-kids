"use client";

import { Expand } from "lucide-react";
import type { GalleryPhoto } from "@/data/gallery";
import { asset, assetSrcSet } from "@/lib/asset";

/** Чередующиеся фигурные рамки для фото: облако, капля, волна, овал, галька, цветок */
export const FRAME_SHAPES = ["mask-cloud", "shape-drop", "mask-wavy", "shape-oval", "shape-pebble", "mask-blob"];

/** Превью фотографии — кнопка, открывающая lightbox. Рамка повторяет форму фигуры. */
export function Thumb({
  photo,
  alt,
  label,
  onOpen,
  sizes,
  shape,
  className = "",
}: {
  photo: GalleryPhoto;
  alt: string;
  label: string;
  onOpen: () => void;
  sizes: string;
  shape: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={label}
      className={`group relative block w-full rounded-[28px] transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-1deg] ${className}`}
    >
      <span aria-hidden="true" className="absolute inset-0 drop-shadow-[0_12px_14px_rgba(26,108,156,0.25)]">
        <span className={`absolute inset-0 bg-white ${shape}`} />
      </span>
      <span className={`absolute inset-[5px] overflow-hidden bg-mint ${shape}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(photo.thumb)}
          srcSet={assetSrcSet(photo.srcSet)}
          sizes={sizes}
          alt={alt}
          width={photo.width ?? undefined}
          height={photo.height ?? undefined}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </span>
      <span className="absolute right-[12%] bottom-[12%] grid size-8 place-items-center rounded-full bg-white/90 text-ink opacity-0 shadow transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        <Expand className="size-4" aria-hidden="true" />
      </span>
    </button>
  );
}
