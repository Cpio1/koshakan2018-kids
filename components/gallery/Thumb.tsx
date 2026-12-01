"use client";

import { Expand } from "lucide-react";
import type { GalleryPhoto } from "@/data/gallery";
import { asset, assetSrcSet } from "@/lib/asset";

/** Превью фотографии — кнопка, открывающая lightbox */
export function Thumb({
  photo,
  alt,
  label,
  onOpen,
  sizes,
  className = "",
}: {
  photo: GalleryPhoto;
  alt: string;
  label: string;
  onOpen: () => void;
  sizes: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={label}
      className={`group relative block w-full overflow-hidden bg-mint ring-4 ring-white shadow-[0_12px_26px_-14px_rgba(41,73,54,0.55)] transition-transform duration-300 hover:-translate-y-1 ${className}`}
    >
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
      <span className="absolute right-2 bottom-2 grid size-8 place-items-center rounded-full bg-white/90 text-ink opacity-0 shadow transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        <Expand className="size-4" aria-hidden="true" />
      </span>
    </button>
  );
}
