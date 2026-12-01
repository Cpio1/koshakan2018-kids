"use client";

import { useCallback, useState } from "react";
import { Camera } from "lucide-react";
import { galleryPhotos } from "@/data/gallery";
import { kindergarten } from "@/data/kindergarten";
import { Deco, Pic, Wave, img } from "./Decorations";
import { FlowerGarland } from "./gallery/FlowerGarland";
import { DesktopGallery } from "./gallery/DesktopGallery";
import { Lightbox } from "./gallery/Lightbox";
import { MobileGallery } from "./gallery/MobileGallery";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { Shape } from "./ui/Shape";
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
      className="section-screen relative isolate flex flex-col justify-center overflow-hidden bg-gradient-to-b from-mint via-[#eefaf1] to-sky-soft pt-6 pb-14 lg:pt-12 lg:pb-24"
    >
      <div aria-hidden="true" className="deco mask-cloud -top-16 -left-24 h-[220px] w-[340px] bg-white/60 lg:h-[300px] lg:w-[460px]" />
      <div aria-hidden="true" className="deco mask-flower -right-20 -bottom-20 size-[260px] bg-sky/25 lg:size-[340px]" />
      <div aria-hidden="true" className="deco shape-drop-r top-[30%] right-[4%] size-[70px] bg-pink/25 max-lg:hidden" />
      <FlowerGarland />
      <Deco src={img.camera} size={34} className="anim-sway top-[8%] left-[5%] max-sm:hidden" />
      <Deco src={img.butterfly} size={30} className="anim-flutter top-[11%] right-[7%] max-lg:hidden" />
      <Deco src={img.butterfly} size={22} className="anim-flutter delay-2 bottom-[70px] left-[44%] max-lg:hidden" />
      <Deco src={img.tulip} size={30} className="anim-sway bottom-[44px] left-[3%] max-lg:hidden" />
      <Deco src={img.sunflower} size={34} className="anim-sway delay-1 right-[3%] bottom-[44px] max-lg:hidden" />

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
      <Wave fill="#fff8e7" variant={3} />
    </section>
  );
}

/** Временная композиция: рамки-«полароиды» с иллюстрациями и ссылка на Instagram */
function GalleryEmpty() {
  const { t } = useLang();
  const frames = [
    { pic: img.kidsHands, ratio: 1.21, bg: "from-sky-soft to-[#b6e2fa]", rot: "-rotate-6", extra: img.tulip, shape: "mask-cloud" },
    { pic: img.kidsBalloons, ratio: 1, bg: "from-sun-soft to-[#fbe38a]", rot: "rotate-2", extra: img.butterfly, shape: "mask-flower" },
    { pic: img.kidsCircle, ratio: 1.04, bg: "from-pink-soft to-[#f8c3d0]", rot: "rotate-6", extra: img.blossom, shape: "shape-drop" },
  ];
  return (
    <Reveal className="mx-auto flex max-w-[960px] flex-col items-center gap-5 lg:flex-row lg:gap-10">
      <div aria-hidden="true" className="flex shrink-0 items-end justify-center">
        {frames.map((f, i) => (
          <div key={i} className={`relative -mx-1.5 ${f.rot} ${i === 1 ? "z-[1] -translate-y-3" : ""}`}>
            <Shape
              shape={f.shape}
              border={6}
              className="size-[96px] sm:size-[120px] lg:size-[176px]"
              innerClassName={`grid place-items-center bg-gradient-to-b ${f.bg}`}
            >
              <Pic src={f.pic} size={0} className="!h-[74%] !w-[78%]" />
            </Shape>
            {i === 0 && <Deco src={img.cherry} size={26} className="-top-2 -left-1 z-[2]" />}
            {i === 1 && <Deco src={f.extra} size={24} className="anim-flutter top-1 -right-2 z-[2]" />}
            {i === 2 && <Deco src={img.glowingStar} size={24} className="anim-twinkle -top-2 -right-1 z-[2]" />}
          </div>
        ))}
      </div>
      <div className="paper max-w-[460px] rounded-[30px_30px_30px_10px] p-4 text-center border-[3px] border-grass lg:p-6 lg:text-left">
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
