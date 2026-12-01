"use client";

import { UtensilsCrossed } from "lucide-react";
import { meals } from "@/data/kindergarten";
import { Deco, Pic, Sunburst, Wave, img } from "./Decorations";
import { ACCENTS } from "./groups/accents";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const N = "/images/nutrition/";
/** Разные формы карточек: купол, чаша, капля, лепесток */
const PLATE_SHAPES = [
  "rounded-[50%_50%_26px_26px/34%_34%_26px_26px]",
  "rounded-[26px_26px_50%_50%/26px_26px_30%_30%]",
  "rounded-[50%_50%_50%_14px/40%_40%_40%_14px]",
  "rounded-[14px_50%_50%_50%/14px_40%_40%_40%]",
];

/** Питание: солнечный фруктовый пикник. Иллюстрации фруктов декоративные — это не меню детского сада. */
export function Nutrition() {
  const { t, lang } = useLang();
  return (
    <section
      id="nutrition"
      aria-labelledby="nutrition-title"
      className="section-screen relative isolate flex flex-col justify-center overflow-hidden bg-gradient-to-b from-sun-soft via-[#fffaf0] to-cream pt-6 pb-14 lg:pt-6 lg:pb-24"
    >
      <span aria-hidden="true" className="deco -top-[300px] left-1/2 block size-[640px] -translate-x-1/2 max-lg:hidden">
        <Sunburst className="anim-spin-slow inset-0 h-full w-full opacity-60" color="#ffffff" rays={24} />
      </span>
      <div aria-hidden="true" className="deco mask-sun -top-10 -left-10 size-[160px] bg-sun/35 lg:size-[230px]" />
      <div aria-hidden="true" className="deco shape-pebble-2 -right-20 bottom-[10%] size-[220px] bg-orange/20 max-lg:hidden" />
      <div aria-hidden="true" className="deco gingham shape-drop bottom-[12%] left-[6%] size-[90px] opacity-60 max-lg:hidden" />
      <Deco src={`${N}strawberry.webp`} size={30} className="anim-sway top-[9%] right-[4%] max-lg:hidden" />
      <Deco src={`${N}cherries.webp`} size={32} className="anim-sway delay-2 bottom-[54px] left-[3%] max-lg:hidden" />
      <Deco src={`${N}watermelon.webp`} size={34} className="anim-bob delay-1 right-[4%] bottom-[58px] max-lg:hidden" />
      <Deco src={img.sunflower} size={34} className="anim-sway delay-3 bottom-[36px] left-[42%] max-lg:hidden" />
      <Deco src={img.bee} size={24} className="anim-flutter top-[7%] left-[36%] max-lg:hidden" />
      <Deco src={img.butterfly} size={26} className="anim-flutter delay-2 top-[3%] right-[6%] lg:hidden" />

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
            <p className="mt-2 max-w-[620px] text-[14px] leading-relaxed font-medium text-ink-soft max-lg:mx-auto max-lg:text-center lg:mt-3 lg:text-[16px]">
              {t.nutrition.description}
            </p>
          </Reveal>

          <Picnic />
        </div>

        <ol className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-4 lg:mt-7 lg:grid-cols-4 lg:gap-5">
          {meals.map((m, i) => {
            const a = ACCENTS[m.accent];
            return (
              <Reveal as="li" key={m.id} delay={i * 80} className="min-w-0">
                <article
                  className={`group relative flex h-full flex-col items-center bg-white px-2 pt-2.5 pb-3 text-center ring-[3px] lg:px-4 lg:pt-4 lg:pb-5 ${PLATE_SHAPES[i]} ${a.ring} ${a.shadow} transition-transform duration-300 hover:-translate-y-1 hover:rotate-[0.8deg]`}
                >
                  <span className="absolute -top-3 left-2 grid size-9 place-items-center lg:-top-4 lg:size-11">
                    <span aria-hidden="true" className="mask-flower absolute inset-0 bg-white" />
                    <span className={`mask-flower absolute inset-[3px] ${a.badge}`} />
                    <span className="relative font-display text-[14px] font-bold text-ink lg:text-[17px]">{i + 1}</span>
                  </span>
                  {/* Тарелка на клетчатой салфетке */}
                  <div aria-hidden="true" className="gingham grid size-[74px] place-items-center rounded-full lg:size-[clamp(98px,15svh,126px)]">
                    <div className="relative grid size-[80%] place-items-center rounded-full bg-white shadow-[inset_0_-5px_0_rgba(0,0,0,0.06),0_6px_14px_-8px_rgba(41,73,54,0.5)]">
                      <Pic src={m.images[0]} size={0} className="!size-[64%] transition-transform duration-300 group-hover:scale-110" />
                      <Pic src={m.images[1]} size={0} className="anim-sway absolute -right-[16%] -bottom-[6%] !size-[46%]" />
                    </div>
                  </div>
                  <p className={`mt-2 text-[11px] font-extrabold tracking-wide uppercase lg:mt-3 lg:text-[12.5px] ${a.text}`}>
                    {t.nutrition.mealOrder(i + 1)}
                  </p>
                  <h3 className="font-display text-[15.5px] leading-tight font-bold text-ink lg:text-[21px]">{m.name[lang]}</h3>
                </article>
              </Reveal>
            );
          })}
        </ol>
        <p className="mt-3 text-center text-[12px] font-semibold text-ink-soft/80 lg:mt-5 lg:text-[13px]">{t.nutrition.note}</p>
      </div>

      <Wave fill="#ffeadb" variant={1} />
    </section>
  );
}

/** Корзинка с фруктами на клетчатом пледе */
function Picnic() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[110px] w-[260px] lg:h-[clamp(150px,24svh,200px)] lg:w-[400px]">
      <div className="gingham mask-wavy absolute inset-x-0 bottom-0 h-[40%] rounded-[50%]" />
      <span className="deco bottom-[12%] left-[2%] block aspect-[1.44] h-[78%]">
        <Pic src={img.kidsCheer} size={0} className="anim-bob !h-full !w-full" />
      </span>
      <Deco src={`${N}basket.webp`} size={0} className="bottom-[10%] left-[54%] !size-[38%]" />
      <Deco src={`${N}apple.webp`} size={0} className="anim-hop bottom-[10%] left-[44%] !size-[17%]" />
      <Deco src={`${N}pear.webp`} size={0} className="anim-hop delay-2 bottom-[14%] right-[4%] !size-[17%]" />
      <Deco src={`${N}strawberry.webp`} size={0} className="anim-sway bottom-[0%] right-[18%] !size-[12%]" />
      <Deco src={`${N}tangerine.webp`} size={0} className="anim-sway delay-1 bottom-[0%] left-[36%] !size-[12%]" />
      
      <Deco src={img.butterfly} size={0} className="anim-flutter top-[0%] right-[6%] !size-[16%]" />
    </div>
  );
}
