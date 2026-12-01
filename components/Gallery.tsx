"use client";

import { useCallback, useState } from "react";
import { Camera } from "lucide-react";
import { galleryPhotos } from "@/data/gallery";
import { kindergarten } from "@/data/kindergarten";
import { Deco, Pic, Wave, img } from "./Decorations";
import { DesktopGallery } from "./gallery/DesktopGallery";
import { Lightbox } from "./gallery/Lightbox";
import { MobileGallery } from "./gallery/MobileGallery";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { InstagramIcon } from "./ui/BrandIcons";
import { btn } from "./ui/styles";

/** Галерея реальных фотографий (public/images/gallery). Пока фото нет — аккуратная временная композиция. */
export function Gallery() {
  const { t, lang } = useLang();
  const [index, setIndex] = useState<number | null>(null);
  const photos = galleryPhotos;
  const altFor = useCallback((i: number) => photos[i]?.alt?.[lang] || t.gallery.photoAlt(i + 1), [photos, lang, t]);
  const close = useCallback(() => setIndex(null), []);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="section-screen relative isolate flex flex-col justify-center overflow-hidden bg-gradient-to-b from-cream via-[#fbfbe9] to-[#eef9e4] pt-6 pb-16 lg:pt-6 lg:pb-24"
    >
      <Deco src={img.camera} size={34} className="anim-sway top-[7%] left-[5%] max-sm:hidden" />
      <Deco src={img.butterfly} size={30} className="anim-flutter top-[10%] right-[7%] max-lg:hidden" />
      <Deco src={img.tulip} size={30} className="anim-sway bottom-[44px] left-[4%] max-lg:hidden" />
      <Deco src={img.chick} size={34} className="anim-hop right-[5%] bottom-[48px] max-lg:hidden" />

      <div className="relative z-[1] mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          id="gallery-title"
          eyebrow={t.gallery.eyebrow}
          icon={<Camera className="size-3.5" aria-hidden="true" />}
          title={t.gallery.title}
          subtitle={t.gallery.subtitle}
          tone="grass"
          className="mb-4 lg:mb-6"
        />
        {photos.length > 0 ? (
          <>
            <DesktopGallery photos={photos} onOpen={setIndex} altFor={altFor} />
            <MobileGallery photos={photos} onOpen={setIndex} altFor={altFor} />
          </>
        ) : (
          <GalleryEmpty />
        )}
      </div>

      <Lightbox photos={photos} index={index} onClose={close} onIndex={setIndex} altFor={altFor} />
      <Wave fill="#f1f9fe" variant={3} />
    </section>
  );
}

/** Временная композиция: рамки-«полароиды» с иллюстрациями и ссылка на Instagram */
function GalleryEmpty() {
  const { t } = useLang();
  const frames = [
    { pic: img.house, bg: "from-sky-soft to-[#bfe6f6]", rot: "-rotate-6", extra: img.tree },
    { pic: img.ewe, bg: "from-mint to-[#bfe6a2]", rot: "rotate-2", extra: img.tulip },
    { pic: "/images/activities/dancer-girl.webp", bg: "from-sun-soft to-[#ffe390]", rot: "rotate-6", extra: "/images/activities/note.webp" },
  ];
  return (
    <Reveal className="mx-auto flex max-w-[960px] flex-col items-center gap-5 lg:flex-row lg:gap-10">
      <div aria-hidden="true" className="flex shrink-0 items-end justify-center">
        {frames.map((f, i) => (
          <div
            key={i}
            className={`relative -mx-2 rounded-[18px] bg-white p-2 pb-6 shadow-[0_14px_30px_-14px_rgba(41,73,54,0.5)] lg:-mx-3 lg:p-2.5 lg:pb-8 ${f.rot} ${
              i === 1 ? "z-[1] -translate-y-2" : ""
            }`}
          >
            <div className={`relative grid size-[86px] place-items-center overflow-hidden rounded-[12px] bg-gradient-to-b sm:size-[110px] lg:size-[168px] ${f.bg}`}>
              <Pic src={f.pic} size={0} className="anim-bob !size-[60%]" />
              <Pic src={f.extra} size={0} className="anim-sway absolute right-[6%] bottom-[6%] !size-[28%]" />
            </div>
            {i === 0 && <Deco src={img.cherry} size={26} className="-top-3 -left-2" />}
            {i === 2 && <Deco src={img.star} size={24} className="anim-twinkle -top-3 -right-2" />}
          </div>
        ))}
      </div>
      <div className="paper max-w-[460px] rounded-[28px] p-4 text-center ring-2 ring-mint lg:p-6 lg:text-left">
        <h3 className="font-display text-[19px] font-bold text-ink lg:text-[22px]">{t.gallery.emptyTitle}</h3>
        <p className="mt-1.5 text-[14.5px] leading-relaxed font-medium text-ink-soft lg:text-[16px]">{t.gallery.emptyText}</p>
        <a
          href={kindergarten.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn.instagram} ${btn.size.md} mt-4`}
        >
          <InstagramIcon className="size-5" />
          {t.gallery.instagram}
        </a>
      </div>
    </Reveal>
  );
}
