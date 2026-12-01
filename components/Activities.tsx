"use client";

import { Activity, Heart, Music, Palette, Sparkles, StretchHorizontal, UserRound, type LucideIcon } from "lucide-react";
import { Deco, Wave, img } from "./Decorations";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const A = "/images/activities/";
const BENEFIT_ICONS: LucideIcon[] = [Music, Activity, StretchHorizontal, Palette, Heart];
const BENEFIT_TONES = [
  "bg-sun text-ink",
  "bg-sky text-ink",
  "bg-grass text-ink",
  "bg-orange text-ink",
  "bg-pink text-ink",
];

/** Дополнительные занятия: хореография (единственное подтверждённое направление) */
export function Activities() {
  const { t } = useLang();
  return (
    <section
      id="activities"
      aria-labelledby="activities-title"
      className="section-screen relative isolate flex flex-col justify-center overflow-hidden bg-gradient-to-b from-orange-soft via-[#fff0e2] to-cream pt-6 pb-16 lg:pt-6 lg:pb-24"
    >
      <Deco src={`${A}note.webp`} size={30} className="anim-note bottom-[64px] left-[30%] max-lg:hidden" />
      <Deco src={`${A}notes.webp`} size={34} className="anim-note delay-2 top-[6%] right-[6%] max-lg:hidden" />
      <Deco src={img.star} size={24} className="anim-twinkle bottom-[70px] left-[6%] max-lg:hidden" />
      <Deco src={img.hibiscus} size={30} className="anim-sway bottom-[44px] left-[44%] max-lg:hidden" />

      <div className="relative z-[1] mx-auto grid w-full max-w-[1240px] gap-4 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-12 lg:px-10">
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
          <div className="mt-3 lg:hidden">
            <Stage compact alt={t.activities.illustrationAlt} />
          </div>

          <div className="paper relative mt-4 rounded-[28px] p-4 ring-2 ring-orange/50 lg:mt-5 lg:rounded-[34px] lg:p-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <h3 className="font-display text-[22px] font-bold text-orange-deep lg:text-[30px]">{t.activities.main}</h3>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sun-soft px-2.5 py-1 text-[12px] font-bold text-sun-deep ring-1 ring-sun lg:text-[13px]">
                <UserRound className="size-3.5" aria-hidden="true" />
                {t.activities.teacher}
              </span>
            </div>
            <p className="mt-2 text-[14.5px] leading-relaxed font-medium text-ink-soft lg:text-[16px]">{t.activities.description}</p>

            <p className="mt-3 flex items-center gap-1.5 text-[13px] font-extrabold tracking-wide text-ink uppercase lg:mt-4">
              <Sparkles className="size-4 text-orange-deep" aria-hidden="true" />
              {t.activities.benefitsTitle}
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5 lg:gap-2">
              {t.activities.benefits.map((b, i) => {
                const Icon = BENEFIT_ICONS[i];
                return (
                  <li
                    key={i}
                    className="flex items-center gap-1.5 rounded-full bg-white py-1 pr-3 pl-1 text-[13px] font-bold text-ink ring-1 ring-orange/40 lg:text-[14.5px]"
                  >
                    <span className={`grid size-6 place-items-center rounded-full lg:size-7 ${BENEFIT_TONES[i]}`}>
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

      <Wave fill="#fff8e7" variant={2} />
    </section>
  );
}

/** Сценка: танцующие дети, барашек, ноты и звёздочки */
function Stage({ compact = false, alt }: { compact?: boolean; alt: string }) {
  const s = compact ? 0.56 : 1;
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative mx-auto overflow-hidden ${
        compact ? "h-[150px] w-full max-w-[420px] rounded-[30px]" : "aspect-[10/9] w-full max-w-[min(520px,calc((100svh-var(--header-h)-120px)*1.11))] rounded-[48%_52%_40%_60%/46%_40%_60%_54%]"
      } bg-[conic-gradient(from_180deg_at_50%_100%,#ffe08a_0deg,#fff3c9_20deg,#ffd0a3_40deg,#fff3c9_60deg,#ffe08a_80deg,#fff3c9_100deg,#ffd0a3_120deg,#fff3c9_140deg,#ffe08a_160deg,#fff3c9_180deg,#ffd0a3_200deg,#fff3c9_220deg,#ffe08a_240deg,#fff3c9_260deg,#ffd0a3_280deg,#fff3c9_300deg,#ffe08a_320deg,#fff3c9_340deg,#ffe08a_360deg)] ring-[6px] ring-white shadow-[0_24px_50px_-24px_rgba(194,90,18,0.55)] lg:ring-[10px]`}
    >
      {/* Сцена-полянка */}
      <svg aria-hidden="true" className="deco inset-x-0 bottom-0 h-[30%] w-full" viewBox="0 0 400 100" preserveAspectRatio="none">
        <path d="M0,40 C90,10 200,12 280,30 C340,42 380,36 400,30 L400,100 L0,100 Z" fill="#a9dc84" />
        <path d="M0,70 C120,48 260,52 400,64 L400,100 L0,100 Z" fill="#85c95d" />
      </svg>

      <Deco src={`${A}dancer-girl.webp`} size={190 * s} className="anim-hop bottom-[10%] left-[4%]" />
      <Deco src={`${A}dancer-boy.webp`} size={176 * s} className="anim-hop delay-1 right-[5%] bottom-[10%]" />
      <Deco src={img.ewe} size={120 * s} className="anim-hop delay-2 bottom-[5%] left-1/2 -translate-x-1/2" />
      <Deco src={`${A}ballet-shoes.webp`} size={44 * s} className="anim-sway bottom-[4%] left-[4%]" />

      <Deco src={`${A}notes.webp`} size={48 * s} className="anim-note top-[10%] left-[14%]" />
      <Deco src={`${A}note.webp`} size={38 * s} className="anim-note delay-2 top-[8%] right-[18%]" />
      <Deco src={`${A}note.webp`} size={30 * s} className="anim-note delay-1 top-[30%] left-[44%]" />
      <Deco src={img.star} size={30 * s} className="anim-twinkle top-[22%] right-[6%]" />
      <Deco src={img.star} size={24 * s} className="anim-twinkle delay-2 top-[34%] left-[5%]" />
      <Deco src={img.sparkles} size={30 * s} className="anim-twinkle delay-1 top-[6%] left-[48%]" />
    </div>
  );
}
