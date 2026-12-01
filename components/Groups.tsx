"use client";

import { Users } from "lucide-react";
import { Deco, Fence, FlowerRow, Wave, img } from "./Decorations";
import { DesktopGroups } from "./groups/DesktopGroups";
import { MobileGroups } from "./groups/MobileGroups";
import { useLang } from "./LanguageProvider";
import { SectionHeading } from "./ui/SectionHeading";

export function Groups() {
  const { t } = useLang();
  return (
    <section
      id="groups"
      aria-labelledby="groups-title"
      className="section-screen relative isolate flex flex-col justify-center overflow-hidden bg-gradient-to-b from-sky-soft via-[#eef9fe] to-[#f8fdff] pt-6 pb-16 lg:pt-6 lg:pb-24"
    >
      <Deco src={img.cloud} size={80} className="anim-drift top-[5%] left-[5%] opacity-90 max-sm:hidden" />
      <Deco src={img.cloud} size={60} className="anim-drift-slow top-[10%] right-[8%] opacity-90 max-sm:hidden" />
      <Deco src={img.bird} size={30} className="anim-flutter top-[8%] right-[24%] max-lg:hidden" />
      <Deco src={img.rainbow} size={64} className="top-[3%] right-[3%] opacity-80 sm:hidden" />
      <Deco src={img.balloon} size={44} className="anim-bob top-[16%] left-[22%] max-xl:hidden" />

      {/* Заборчик и цветы по нижнему краю */}
      <span className="deco bottom-[26px] left-[2%] hidden w-[220px] opacity-90 lg:block">
        <Fence className="!relative block h-auto w-full" posts={6} />
      </span>
      <span className="deco right-[2%] bottom-[26px] hidden w-[180px] opacity-90 lg:block">
        <Fence className="!relative block h-auto w-full" posts={5} />
      </span>
      <FlowerRow
        className="hidden lg:block"
        items={[
          { src: img.tulip, size: 28, left: "17%", bottom: 34 },
          { src: img.blossom, size: 24, left: "20%", bottom: 30, delay: 2 },
          { src: img.sunflower, size: 34, left: "79%", bottom: 36, delay: 1 },
        ]}
      />

      <div className="relative z-[1] mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          id="groups-title"
          eyebrow={t.groups.eyebrow}
          icon={<Users className="size-3.5" aria-hidden="true" />}
          title={t.groups.title}
          subtitle={t.groups.subtitle}
          tone="sky"
          className="mb-5 lg:mb-8"
        />
        <DesktopGroups />
        <MobileGroups />
      </div>

      <Wave fill="#fff3c9" variant={3} />
    </section>
  );
}
