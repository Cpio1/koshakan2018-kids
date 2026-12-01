"use client";

import { Clock, Languages, Smile } from "lucide-react";
import { kindergarten } from "@/data/kindergarten";
import { Deco, Pic, Wave, img } from "./Decorations";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

/** Иллюстрации и цвета карточек «О нас» (порядок совпадает с translations.about.cards) */
const CARD_STYLE = [
  { pic: "/images/contacts/speech.webp", bg: "bg-sky-soft", ring: "ring-sky/60", shape: "blob-a" },
  { pic: "/images/decorations/seedling.webp", bg: "bg-mint", ring: "ring-grass/50", shape: "blob-b" },
  { pic: "/images/nutrition/apple.webp", bg: "bg-orange-soft", ring: "ring-orange/60", shape: "blob-b" },
  { pic: "/images/groups/palette.webp", bg: "bg-sun-soft", ring: "ring-sun/70", shape: "blob-a" },
  { pic: "/images/groups/puzzle.webp", bg: "bg-[#ffe4ec]", ring: "ring-pink/50", shape: "blob-a" },
  { pic: "/images/activities/ballet-shoes.webp", bg: "bg-sky-soft", ring: "ring-sky/60", shape: "blob-b" },
];

export function About() {
  const { t } = useLang();
  const q = t.about.quick;
  const quick = [
    { icon: Clock, label: q.hours, value: kindergarten.hours, tone: "bg-sun text-ink" },
    { icon: Smile, label: q.ages, value: q.agesValue, tone: "bg-orange text-ink" },
    { icon: Languages, label: q.language, value: q.languageValue, tone: "bg-grass text-ink" },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-screen relative isolate flex flex-col justify-center overflow-hidden bg-gradient-to-b from-mint via-[#e9f8dc] to-[#f3fbe9] pt-6 pb-14 lg:pt-8 lg:pb-20"
    >
      {/* Декор: облака, бабочка, цветы */}
      <Deco src={img.cloud} size={70} className="anim-drift top-[4%] left-[38%] opacity-70 max-lg:hidden" />
      <Deco src={img.cloud} size={56} className="anim-drift-slow top-[2%] right-[6%] opacity-70 max-lg:hidden" />
      <Deco src={img.butterfly} size={30} className="anim-flutter top-[5%] left-[28%] max-lg:hidden" />
      <Deco src={img.ladybug} size={24} className="anim-hop bottom-[60px] left-[46%] max-lg:hidden" />
      <Deco src={img.cherry} size={30} className="anim-sway bottom-[46px] right-[3%]" />

      <div className="relative z-[1] mx-auto grid w-full max-w-[1240px] gap-5 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.15fr] lg:items-center lg:gap-12 lg:px-10">
        <Reveal>
          <SectionHeading
            id="about-title"
            title={t.about.title}
            subtitle={t.about.subtitle}
            align="left"
            tone="grass"
            className="max-lg:text-center"
          />
          <div className="mt-3 space-y-2 text-[14px] leading-relaxed font-medium text-ink-soft lg:mt-4 lg:text-[16px]">
            {t.about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Барашек с цветочком + быстрые факты */}
          <div className="relative mt-4 flex items-end gap-3 lg:mt-5">
            <div aria-hidden="true" className="relative hidden h-[110px] w-[104px] shrink-0 sm:block">
              <Deco src={img.ewe} size={96} className="anim-bob bottom-0 left-0" />
              <Deco src={img.tulip} size={38} className="anim-sway delay-1 bottom-0 left-[66px]" />
            </div>
            <ul className="paper grid flex-1 grid-cols-3 gap-1 rounded-[22px] p-2 ring-1 ring-white">
              {quick.map(({ icon: Icon, label, value, tone }) => (
                <li key={label} className="flex flex-col items-center gap-1 rounded-2xl px-1 py-1.5 text-center">
                  <span className={`grid size-8 place-items-center rounded-full ${tone}`}>
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] leading-tight font-bold text-ink-soft lg:text-[12px]">{label}</span>
                  <span className="text-[13px] leading-tight font-extrabold text-ink lg:text-[15px]">{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <ul className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3 lg:gap-4">
          {t.about.cards.map((card, i) => {
            const s = CARD_STYLE[i];
            return (
              <Reveal as="li" key={i} delay={i * 70} className={`relative ${i % 3 === 1 ? "lg:translate-y-4" : ""}`}>
                <div
                  className={`${s.shape} ${s.bg} group grid h-full grid-cols-[36px_1fr] content-start items-center gap-x-2 gap-y-1 p-2.5 ring-2 ${s.ring} transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-0.6deg] sm:p-3 lg:flex lg:flex-col lg:items-start lg:gap-2 lg:p-4`}
                >
                  <span className="grid size-9 place-items-center rounded-xl bg-white/80 shadow-[0_6px_14px_-8px_rgba(41,73,54,0.5)] lg:size-14 lg:rounded-2xl">
                    <Pic src={s.pic} size={28} className="transition-transform duration-300 group-hover:scale-110 lg:!size-11" />
                  </span>
                  <h3 className="font-display text-[13px] leading-tight font-bold text-ink sm:text-[14px] lg:text-[16px] lg:leading-snug">{card.title}</h3>
                  <p className="col-span-2 text-[12px] leading-snug font-medium text-ink-soft sm:text-[12.5px] lg:text-[13.5px]">{card.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>

      <Wave fill="#e4f5fc" variant={2} />
    </section>
  );
}
