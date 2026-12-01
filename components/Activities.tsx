"use client";

import { Activity, Heart, Music, Palette, Sparkles, StretchHorizontal, UserRound, type LucideIcon } from "lucide-react";
import { Deco, Pic, RainbowArc, RibbonLine, Sunburst, Wave, img } from "./Decorations";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const A = "/images/activities/";
const BENEFIT_ICONS: LucideIcon[] = [Music, Activity, StretchHorizontal, Palette, Heart];
const BENEFIT_TONES = ["bg-sun", "bg-sky", "bg-grass", "bg-orange", "bg-pink"];

/** Дополнительные занятия: хореография (единственное подтверждённое направление) */
export function Activities() {
  const { t } = useLang();
  return (
    <section
      id="activities"
      aria-labelledby="activities-title"
      className="section-screen relative isolate flex flex-col justify-center overflow-hidden bg-gradient-to-br from-orange-soft via-[#fff0ea] to-pink-soft pt-6 pb-14 lg:pt-6 lg:pb-24"
    >
      {/* Разноцветные ленты на фоне */}
      <RibbonLine className="top-[10%] -left-[2%] h-[70px] w-[44%] opacity-50 max-lg:hidden" color="#f49aaf" />
      <RibbonLine className="right-[-2%] bottom-[16%] h-[70px] w-[40%] opacity-45 max-lg:hidden" color="#83ccf4" variant={2} />
      <RibbonLine className="top-[4%] right-0 h-[40px] w-[60%] opacity-40 lg:hidden" color="#f9d849" variant={2} />
      <Deco src={`${A}notes.webp`} size={34} className="anim-note top-[7%] left-[44%] max-lg:hidden" />
      <Deco src={img.glowingStar} size={26} className="anim-twinkle bottom-[70px] left-[5%] max-lg:hidden" />
      <Deco src={img.ribbon} size={34} className="anim-sway bottom-[50px] left-[44%] max-lg:hidden" />

      <div className="relative z-[1] mx-auto grid w-full max-w-[1240px] gap-4 px-4 sm:px-6 lg:grid-cols-[1fr_1.02fr] lg:items-center lg:gap-12 lg:px-10">
        <Reveal>
          <SectionHeading
            id="activities-title"
            eyebrow={t.activities.eyebrow}
            icon={<Music className="size-3.5" aria-hidden="true" />}
            title={t.activities.title}
            tone="orange"
            align="left"
            className="max-lg:text-center"
          />

          {/* Мобильная сценка (на десктопе — справа) */}
          <div className="mt-4 lg:hidden">
            <Stage compact alt={t.activities.illustrationAlt} />
          </div>

          <div className="relative mt-4 rounded-[30px_30px_30px_10px] bg-white/90 p-4 ring-[3px] ring-orange/60 shadow-[0_18px_40px_-24px_rgba(185,85,27,0.6)] lg:mt-6 lg:rounded-[40px_40px_40px_14px] lg:p-6">
            <Deco src={img.sparkles} size={28} className="anim-twinkle -top-3 -right-2 z-[2]" />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <h3 className="font-display text-[24px] font-bold text-orange-deep lg:text-[32px]">{t.activities.main}</h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sun-soft px-2.5 py-1 text-[12px] font-bold text-sun-deep ring-1 ring-sun lg:text-[13px]">
                <UserRound className="size-3.5" aria-hidden="true" />
                {t.activities.teacher}
              </span>
            </div>
            <p className="mt-2 text-[14.5px] leading-relaxed font-medium text-ink-soft lg:text-[16px]">{t.activities.description}</p>

            <p className="mt-3 flex items-center gap-1.5 text-[13px] font-extrabold tracking-wide text-ink uppercase lg:mt-4">
              <Sparkles className="size-4 text-pink-deep" aria-hidden="true" />
              {t.activities.benefitsTitle}
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5 lg:gap-2">
              {t.activities.benefits.map((b, i) => {
                const Icon = BENEFIT_ICONS[i];
                return (
                  <li
                    key={i}
                    className="flex items-center gap-1.5 rounded-full bg-white py-1 pr-3 pl-1 text-[13px] font-bold text-ink shadow-[0_4px_10px_-6px_rgba(41,73,54,0.4)] ring-1 ring-orange/30 transition-transform duration-200 hover:-translate-y-0.5 lg:text-[14.5px]"
                  >
                    <span className={`grid size-6 place-items-center rounded-full text-ink lg:size-7 ${BENEFIT_TONES[i]}`}>
                      <Icon className="size-3.5" aria-hidden="true" />
                    </span>
                    {b}
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>

        <div className="hidden lg:block">
          <Stage alt={t.activities.illustrationAlt} />
        </div>
      </div>

      <Wave fill="#e8f7d8" variant={2} />
    </section>
  );
}

/** Сценка: танцующие дети на солнечной сцене, радуга, ноты, ленты и звёздочки */
function Stage({ compact = false, alt }: { compact?: boolean; alt: string }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative mx-auto overflow-hidden bg-gradient-to-b from-[#ffe9a8] via-[#fff4d0] to-[#ffe1cf] ring-white shadow-[0_24px_50px_-24px_rgba(185,85,27,0.55)] ${
        compact
          ? "h-[170px] w-full max-w-[440px] rounded-[34px_54px_34px_54px] ring-[5px]"
          : "blob-c aspect-[10/9] w-full max-w-[min(540px,calc((100svh-var(--header-h)-120px)*1.11))] ring-[10px]"
      }`}
    >
      <span aria-hidden="true" className="deco -bottom-[40%] left-1/2 block aspect-square w-[140%] -translate-x-1/2">
        <Sunburst className="anim-spin-slow inset-0 h-full w-full opacity-80" color="#ffffff" rays={22} />
      </span>
      <span aria-hidden="true" className={`deco left-1/2 block -translate-x-1/2 ${compact ? "top-[6%] w-[64%]" : "top-[8%] w-[78%]"}`}>
        <RainbowArc className="!relative block h-auto w-full" opacity={0.75} />
      </span>

      {/* Полянка-сцена */}
      <svg aria-hidden="true" className="deco inset-x-0 bottom-0 h-[26%] w-full" viewBox="0 0 400 100" preserveAspectRatio="none">
        <path d="M0,40 C90,10 200,12 280,30 C340,42 380,36 400,30 L400,100 L0,100 Z" fill="#c4eb9c" />
        <path d="M0,70 C120,48 260,52 400,64 L400,100 L0,100 Z" fill="#a6dd72" />
      </svg>

      {/* Танцующие дети */}
      <span className={`deco left-1/2 block aspect-[1.28] -translate-x-1/2 ${compact ? "bottom-[6%] w-[46%]" : "bottom-[7%] w-[70%]"}`}>
        <Pic src={img.kidsDancing} size={0} className="anim-bob !h-full !w-full" />
      </span>

      <Deco src={`${A}notes.webp`} size={0} className="anim-note top-[12%] left-[8%] !size-[11%]" />
      <Deco src={`${A}note.webp`} size={0} className="anim-note delay-2 top-[10%] right-[10%] !size-[9%]" />
      <Deco src={`${A}notes2.webp`} size={0} className="anim-note delay-1 top-[40%] right-[6%] !size-[9%]" />
      <Deco src={img.ribbon} size={0} className="anim-sway top-[42%] left-[5%] !size-[10%]" />
      <Deco src={`${A}ballet-shoes.webp`} size={0} className="anim-sway delay-2 bottom-[4%] left-[6%] !size-[11%]" />
      <Deco src={img.glowingStar} size={0} className="anim-twinkle top-[26%] left-[24%] !size-[6%]" />
      <Deco src={img.star} size={0} className="anim-twinkle delay-2 top-[24%] right-[24%] !size-[6%]" />
      <Deco src={img.tulip} size={0} className="anim-sway delay-1 right-[6%] bottom-[4%] !size-[9%]" />
      <Deco src={img.blossom} size={0} className="anim-sway delay-3 right-[18%] bottom-[2%] !size-[7%]" />
    </div>
  );
}
