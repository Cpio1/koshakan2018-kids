"use client";

import { Users } from "lucide-react";
import { Deco, FlowerRow, Wave, img } from "./Decorations";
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
      className="section-screen relative isolate flex flex-col justify-center overflow-hidden bg-gradient-to-b from-sky-soft via-[#eef9ff] to-[#f7fcff] pt-6 pb-14 lg:pt-6 lg:pb-24"
    >
      <div aria-hidden="true" className="deco dots-bg inset-0 opacity-70" />
      <div aria-hidden="true" className="deco mask-cloud top-[30%] -left-28 h-[200px] w-[320px] bg-white/70 max-lg:hidden" />
      <div aria-hidden="true" className="deco mask-cloud -right-24 bottom-[14%] h-[180px] w-[300px] bg-white/70 max-lg:hidden" />
      <div aria-hidden="true" className="deco shape-drop top-[22%] right-[30%] size-[46px] bg-sun/40 max-lg:hidden" />
      <div aria-hidden="true" className="deco mask-flower bottom-[8%] left-[30%] size-[54px] bg-pink/30 max-lg:hidden" />
      <Deco src={img.cloud} size={84} className="anim-drift top-[4%] left-[4%] opacity-95 max-sm:hidden" />
      <Deco src={img.cloud} size={62} className="anim-drift-slow top-[9%] right-[6%] opacity-95 max-sm:hidden" />
      <Deco src={img.balloons} size={70} ratio={0.85} className="anim-float top-[6%] left-[19%] max-lg:hidden" />
      <Deco src={img.balloon} size={46} className="anim-float delay-2 top-[8%] right-[20%] max-lg:hidden" />
      <Deco src={img.rainbow} size={56} className="top-[2%] right-[3%] opacity-90 sm:hidden" />
      <Deco src={img.kite} size={40} className="anim-sway top-[3%] left-[3%] sm:hidden" />

      <FlowerRow
        className="hidden lg:block"
        items={[
          { src: img.tulip, size: 28, left: "3%", bottom: 30 },
          { src: img.whiteFlower, size: 22, left: "6%", bottom: 22, delay: 2 },
          { src: img.sunflower, size: 34, left: "93%", bottom: 32, delay: 1 },
          { src: img.blossom, size: 22, left: "50%", bottom: 22, delay: 3 },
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

      <Wave fill="#fff6cf" variant={3} />
    </section>
  );
}
