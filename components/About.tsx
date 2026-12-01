"use client";

import { Clock, Heart, Languages, Smile } from "lucide-react";
import { kindergarten } from "@/data/kindergarten";
import { Deco, Pic, Wave, img } from "./Decorations";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { Shape } from "./ui/Shape";

/** Иллюстрации и цвета пунктов «О нас» (порядок совпадает с translations.about.cards) */
const CARD_STYLE = [
  { pic: "/images/contacts/speech.webp", bg: "bg-sky-soft", ring: "border-2 border-sky", shape: "rounded-[34px_34px_34px_8px]" },
  { pic: "/images/decorations/seedling.webp", bg: "bg-mint", ring: "border-2 border-dashed border-grass-deep/50", shape: "rounded-[50px_14px_50px_14px]" },
  { pic: "/images/nutrition/apple.webp", bg: "bg-orange-soft", ring: "border-2 border-orange", shape: "rounded-[14px_40px_14px_40px]" },
  { pic: "/images/groups/palette.webp", bg: "bg-sun-soft", ring: "border-2 border-dashed border-sun-deep/40", shape: "rounded-[40px_40px_14px_40px]" },
  { pic: "/images/groups/puzzle.webp", bg: "bg-pink-soft", ring: "border-2 border-pink", shape: "rounded-[8px_34px_34px_34px]" },
  { pic: "/images/activities/ballet-shoes.webp", bg: "bg-sky-soft", ring: "border-2 border-dashed border-sky-deep/40", shape: "rounded-[44px_16px_44px_44px]" },
];

export function About() {
  const { t } = useLang();
  const q = t.about.quick;
  const quick = [
    { icon: Clock, label: q.hours, value: kindergarten.hours, tone: "bg-sun" },
    { icon: Smile, label: q.ages, value: q.agesValue, tone: "bg-orange" },
    { icon: Languages, label: q.language, value: q.languageValue, tone: "bg-grass" },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-screen relative isolate flex flex-col justify-center overflow-hidden bg-cream pt-6 pb-12 lg:pt-6 lg:pb-20 short:pb-12"
    >
      {/* Мягкие цветные пятна фона */}
      <div aria-hidden="true" className="deco mask-cloud -top-20 -right-28 h-[260px] w-[380px] bg-sky-soft lg:h-[360px] lg:w-[560px]" />
      <div aria-hidden="true" className="deco shape-drop -bottom-24 -left-24 size-[260px] bg-sun-soft lg:size-[360px]" />
      <div aria-hidden="true" className="deco mask-sun top-[40%] right-[43%] hidden size-[120px] bg-pink-soft/80 lg:block" />

      <Deco src={img.cloud} size={64} className="anim-drift top-[4%] left-[44%] opacity-80 max-lg:hidden" />
      <Deco src={img.butterfly} size={30} className="anim-flutter top-[8%] right-[5%] max-lg:hidden" />
      <Deco src={img.ladybug} size={22} className="anim-hop bottom-[54px] right-[46%] max-lg:hidden" />
      <Deco src={img.whiteFlower} size={28} className="anim-sway bottom-[40px] right-[3%] max-lg:hidden" />

      <div className="relative z-[1] mx-auto grid w-full max-w-[1240px] gap-4 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-12 lg:px-10">
        <div className="lg:hidden">
          <SectionHeading id="about-title-m" title={t.about.title} subtitle={t.about.subtitle} tone="pink" />
        </div>

        {/* Иллюстрация: дети с кубиками и книгой */}
        <Reveal className="order-2 lg:order-1">
          <AboutScene />
        </Reveal>

        <Reveal className="order-3 lg:order-2" delay={100}>
          <div className="hidden lg:block">
            <SectionHeading
              id="about-title"
              eyebrow={t.about.eyebrow !== t.about.title ? t.about.eyebrow : undefined}
              icon={<Heart className="size-3.5" aria-hidden="true" />}
              title={t.about.title}
              subtitle={t.about.subtitle}
              align="left"
              tone="pink"
            />
          </div>
          <div className="mt-1 space-y-2 text-[14px] leading-relaxed font-medium text-ink-soft lg:mt-4 lg:text-[16px] short:mt-3 short:space-y-1.5 short:text-[14.5px] short:leading-normal">
            {t.about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <ul className="mt-3 grid grid-cols-3 gap-1.5 lg:mt-4 lg:flex lg:flex-wrap lg:gap-2 short:mt-3">
            {quick.map(({ icon: Icon, label, value, tone }) => (
              <li
                key={label}
                className="flex flex-col items-center gap-0.5 rounded-[18px] bg-white px-1 py-1.5 text-center shadow-[0_6px_16px_-10px_rgba(41,73,54,0.45)] lg:flex-row lg:gap-2 lg:rounded-full lg:py-1.5 lg:pr-4 lg:pl-1.5 lg:text-left"
              >
                <span className={`mask-sun grid size-8 shrink-0 place-items-center text-ink lg:size-10 ${tone}`}>
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[10.5px] font-bold text-ink-soft lg:text-[11.5px]">{label}</span>
                  <span className="block text-[13px] font-extrabold text-ink lg:text-[15px]">{value}</span>
                </span>
              </li>
            ))}
          </ul>

          <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:mt-5 lg:gap-3 short:mt-3 short:gap-2">
            {t.about.cards.map((card, i) => {
              const s = CARD_STYLE[i];
              return (
                <li
                  key={i}
                  className={`${s.shape} ${s.bg} group flex items-start gap-2 p-2 ${s.ring} transition-transform duration-300 hover:-translate-y-1 lg:p-2.5 short:p-2`}
                >
                  <span className="mask-flower grid size-10 shrink-0 place-items-center bg-white lg:size-12 short:size-10">
                    <Pic src={s.pic} size={26} className="transition-transform duration-300 group-hover:scale-110 lg:!size-8" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[13px] leading-tight font-bold text-ink lg:text-[14.5px]">{card.title}</span>
                    <span className="mt-0.5 block text-[11.5px] leading-snug font-medium text-ink-soft lg:text-[12.5px] short:text-[12px] short:leading-tight">{card.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>

      <Wave fill="#e3f4fd" variant={2} />
    </section>
  );
}

/** Композиция «знакомство»: органическая форма, дети с кубиками, девочка с книгой, игрушки и цветы */
function AboutScene() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[min(520px,calc((100svh-var(--header-h)-120px)*1.12))]">
      <div className="relative aspect-[16/10] lg:aspect-[1.12]">
        <Shape
          shape="mask-flower"
          border={8}
          shadow="0 18px 24px rgba(26,108,156,0.25)"
          className="!absolute inset-[2%_4%_0_4%] lg:inset-[4%_2%_2%_2%]"
          innerClassName="bg-gradient-to-br from-sky to-[#c6ebfc]"
        >
          <div className="dots-bg absolute inset-0" />
        </Shape>
        <div className="mask-hilltop absolute right-[6%] bottom-[4%] h-[40%] w-[80%] rounded-b-[40%] bg-grass/90" />

        <Deco src={img.sun} size={0} className="anim-bob top-[2%] right-[8%] !size-[15%]" />
        <Deco src={img.cloud} size={0} className="anim-drift top-[12%] left-[10%] !size-[16%] opacity-95" />
        <Deco src={img.rainbow} size={0} className="top-[10%] left-[36%] !size-[22%] opacity-95" />

        <span className="deco bottom-[6%] left-[4%] block aspect-[1.64] w-[66%]">
          <Pic src={img.kidsBlocks} size={0} className="!h-full !w-full" />
        </span>
        <span className="deco right-[6%] bottom-[5%] block aspect-[0.6] w-[22%]">
          <Pic src={img.kidsReading} size={0} className="!h-full !w-full" />
        </span>

        <Deco src="/images/groups/books.webp" size={0} className="anim-bob delay-1 right-[30%] bottom-[4%] !size-[13%]" />
        <Deco src="/images/groups/crayon.webp" size={0} className="anim-sway top-[34%] right-[6%] !size-[11%]" />
        <Deco src="/images/groups/abc-blocks.webp" size={0} className="anim-bob delay-2 top-[34%] left-[2%] !size-[13%]" />
        <Deco src={img.tulip} size={0} className="anim-sway delay-3 bottom-[0%] left-[0%] !size-[10%]" />
        <Deco src={img.blossom} size={0} className="anim-sway delay-1 -bottom-[1%] left-[60%] !size-[8%]" />
        <Deco src={img.butterfly} size={0} className="anim-flutter top-[26%] left-[52%] !size-[9%]" />
      </div>
    </div>
  );
}
