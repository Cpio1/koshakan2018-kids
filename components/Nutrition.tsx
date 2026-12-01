"use client";

import { UtensilsCrossed } from "lucide-react";
import { meals } from "@/data/kindergarten";
import { Deco, Pic, Wave, img } from "./Decorations";
import { ACCENTS } from "./groups/accents";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const N = "/images/nutrition/";

/** Питание: 4 приёма пищи. Иллюстрации декоративные — это не меню детского сада. */
export function Nutrition() {
  const { t, lang } = useLang();
  return (
    <section
      id="nutrition"
      aria-labelledby="nutrition-title"
      className="section-screen relative isolate flex flex-col justify-center overflow-hidden bg-gradient-to-b from-sun-soft via-[#fff6d9] to-cream pt-6 pb-16 lg:pt-6 lg:pb-24"
    >
      {/* Солнышко и фрукты по краям */}
      <Deco src={img.sun} size={64} className="anim-bob top-[5%] right-[26%] max-lg:hidden" />
      <Deco src={`${N}strawberry.webp`} size={30} className="anim-sway top-[10%] right-[5%] max-lg:hidden" />
      <Deco src={`${N}grapes.webp`} size={34} className="anim-sway delay-2 bottom-[54px] left-[3%] max-lg:hidden" />
      <Deco src={`${N}carrot.webp`} size={32} className="anim-sway delay-1 right-[4%] bottom-[60px] max-lg:hidden" />
      <Deco src={img.sunflower} size={36} className="anim-sway delay-3 bottom-[40px] left-[40%] max-lg:hidden" />
      <Deco src={img.bee} size={26} className="anim-flutter top-[8%] left-[42%] max-lg:hidden" />

      <div className="relative z-[1] mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-3 lg:grid-cols-[1fr_auto] lg:gap-10">
          <Reveal>
            <SectionHeading
              id="nutrition-title"
              eyebrow={t.nutrition.eyebrow}
              icon={<UtensilsCrossed className="size-3.5" aria-hidden="true" />}
              title={t.nutrition.title}
              subtitle={t.nutrition.subtitle}
              tone="sun"
              align="left"
              className="max-lg:text-center"
            />
            <p className="mt-2 max-w-[640px] text-[14.5px] leading-relaxed font-medium text-ink-soft max-lg:mx-auto max-lg:text-center lg:mt-3 lg:text-[16px]">
              {t.nutrition.description}
            </p>
          </Reveal>

          {/* Барашек с корзинкой фруктов */}
          <div aria-hidden="true" className="relative mx-auto h-[96px] w-[200px] lg:h-[170px] lg:w-[300px]">
            <svg className="deco inset-x-0 bottom-0 h-[34%] w-full" viewBox="0 0 300 60" preserveAspectRatio="none">
              <ellipse cx="150" cy="44" rx="146" ry="20" fill="#cfeab0" />
            </svg>
            <Deco src={img.ewe} size={0} className="anim-bob bottom-[10%] left-[8%] !size-[78px] lg:!size-[136px]" />
            <Deco src={`${N}basket.webp`} size={0} className="bottom-[4%] left-[44%] !size-[52px] lg:!size-[84px]" />
            <Deco src={`${N}apple.webp`} size={0} className="anim-hop right-[10%] bottom-[8%] !size-[30px] lg:!size-[44px]" />
            <Deco src={`${N}pear.webp`} size={0} className="anim-hop delay-2 right-[2%] bottom-[30%] !size-[24px] lg:!size-[36px]" />
          </div>
        </div>

        <ol className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-4 lg:mt-7 lg:grid-cols-4 lg:gap-5">
          {meals.map((m, i) => {
            const a = ACCENTS[m.accent];
            return (
              <Reveal as="li" key={m.id} delay={i * 80} className="min-w-0">
                <article
                  className={`group relative flex h-full flex-col items-center rounded-[22px] bg-white px-2 pt-2.5 pb-3 text-center ring-2 lg:rounded-[30px] lg:px-4 lg:pt-4 lg:pb-5 ${a.ring} ${a.shadow} transition-transform duration-300 hover:-translate-y-1`}
                >
                  <span
                    className={`absolute -top-2.5 left-3 grid size-7 place-items-center rounded-full font-display text-[14px] font-bold ring-[3px] ring-white lg:-top-3 lg:size-9 lg:text-[17px] ${a.badge}`}
                  >
                    {i + 1}
                  </span>
                  {/* Тарелка с иллюстрациями */}
                  <div
                    aria-hidden="true"
                    className={`relative grid h-[70px] w-[70px] place-items-center rounded-full bg-gradient-to-b ${a.window} ring-4 ring-white shadow-[inset_0_-6px_0_rgba(0,0,0,0.05)] lg:h-[clamp(96px,15svh,124px)] lg:w-[clamp(96px,15svh,124px)]`}
                  >
                    <Pic src={m.images[0]} size={0} className="!size-[44px] transition-transform duration-300 group-hover:scale-110 lg:!size-[clamp(58px,9.5svh,78px)]" />
                    <Pic
                      src={m.images[1]}
                      size={0}
                      className="anim-sway absolute -right-2 -bottom-1 !size-[30px] lg:-right-3 lg:!size-[clamp(38px,6svh,50px)]"
                    />
                  </div>
                  <p className={`mt-2 text-[11px] font-extrabold tracking-wide uppercase lg:mt-3 lg:text-[12.5px] ${a.text}`}>
                    {t.nutrition.mealOrder(i + 1)}
                  </p>
                  <h3 className="font-display text-[15px] leading-tight font-bold text-ink lg:text-[20px]">{m.name[lang]}</h3>
                </article>
              </Reveal>
            );
          })}
        </ol>
        <p className="mt-3 text-center text-[12px] font-semibold text-ink-soft/80 lg:mt-5 lg:text-[13px]">{t.nutrition.note}</p>
      </div>

      <Wave fill="#ffe8d3" variant={1} />
    </section>
  );
}
