"use client";

import { Activity, Heart, Music, Palette, Sparkles, StretchHorizontal, UserRound, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Deco, Pic, RainbowArc, RibbonLine, Sunburst, Wave, img } from "./Decorations";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { Shape } from "./ui/Shape";

const A = "/images/activities/";
const BENEFIT_ICONS: LucideIcon[] = [Music, Activity, StretchHorizontal, Palette, Heart];
const BENEFIT_TONES = ["bg-sun", "bg-sky", "bg-grass", "bg-orange", "bg-pink"];

/** Дополнительные занятия: хореография и логопед — две карточки (рядом на десктопе, друг под другом на мобильных) */
export function Activities() {
  const { t } = useLang();
  const a = t.activities;
  return (
    <section
      id="activities"
      aria-labelledby="activities-title"
      className="section-screen relative isolate flex flex-col justify-center overflow-hidden bg-gradient-to-br from-orange-soft via-[#fff0ea] to-pink-soft pt-6 pb-14 lg:pt-6 lg:pb-20 short:pb-14"
    >
      {/* Фон: ленты, ноты, мягкие пятна-капли */}
      <div aria-hidden="true" className="deco shape-pebble -top-16 left-[38%] size-[220px] bg-sun/25 max-lg:hidden" />
      <div aria-hidden="true" className="deco shape-drop -right-16 bottom-[8%] size-[200px] bg-sky/20" />
      <RibbonLine className="top-[8%] -left-[2%] h-[60px] w-[34%] opacity-50 max-lg:hidden" color="#f49aaf" />
      <RibbonLine className="top-[6%] right-[-2%] h-[60px] w-[32%] opacity-45 max-lg:hidden" color="#83ccf4" variant={2} />
      <RibbonLine className="top-[3%] right-0 h-[40px] w-[60%] opacity-40 lg:hidden" color="#f9d849" variant={2} />
      <Deco src={`${A}notes.webp`} size={32} className="anim-note top-[9%] left-[30%] max-lg:hidden" />
      <Deco src={img.glowingStar} size={26} className="anim-twinkle top-[12%] right-[28%] max-lg:hidden" />
      <Deco src={img.ribbon} size={32} className="anim-sway bottom-[44px] left-[3%] max-lg:hidden" />
      <Deco src={img.tulip} size={30} className="anim-sway delay-2 right-[3%] bottom-[44px] max-lg:hidden" />

      <div className="relative z-[1] mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          id="activities-title"
          eyebrow={a.eyebrow}
          icon={<Music className="size-3.5" aria-hidden="true" />}
          title={a.title}
          tone="orange"
          className="mb-4 lg:mb-6 short:mb-4"
        />

        <ul className="grid gap-4 lg:grid-cols-2 lg:items-start lg:gap-8">
          {/* 1. Хореография — карточка-«лист» с облачной сценой */}
          <Reveal as="li">
            <ActivityCard
              variant="dance"
              art={<DanceScene alt={a.illustrationAlt} />}
              title={a.main}
              badge={
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sun-soft px-2.5 py-0.5 text-[11.5px] font-bold text-sun-deep ring-1 ring-sun lg:py-1 lg:text-[13px]">
                  <UserRound className="size-3.5" aria-hidden="true" />
                  {a.teacher}
                </span>
              }
              description={a.description}
            >
              <p className="mt-2.5 flex items-center gap-1.5 text-[12px] font-extrabold tracking-wide text-ink uppercase lg:mt-3 lg:text-[13px]">
                <Sparkles className="size-4 text-pink-deep" aria-hidden="true" />
                {a.benefitsTitle}
              </p>
              <ul className="mt-1.5 flex flex-wrap gap-1.5">
                {a.benefits.map((b, i) => {
                  const Icon = BENEFIT_ICONS[i];
                  return (
                    <li
                      key={i}
                      className="flex items-center gap-1.5 rounded-full bg-white py-0.5 pr-2.5 pl-0.5 text-[12px] font-bold text-ink shadow-[0_4px_10px_-6px_rgba(41,73,54,0.4)] ring-1 ring-orange/30 transition-transform duration-200 hover:-translate-y-0.5 lg:py-1 lg:pr-3 lg:pl-1 lg:text-[13.5px] short:py-0.5 short:text-[13px]"
                    >
                      <span className={`mask-flower grid size-5 place-items-center text-ink lg:size-6 ${BENEFIT_TONES[i]}`}>
                        <Icon className="size-3" aria-hidden="true" />
                      </span>
                      {b}
                    </li>
                  );
                })}
              </ul>
            </ActivityCard>
          </Reveal>

          {/* 2. Логопед — карточка в форме облачка речи */}
          <Reveal as="li" delay={120}>
            <ActivityCard variant="speech" art={<SpeechScene alt={a.speech.illustrationAlt} />} title={a.speech.title} description={a.speech.description} />
          </Reveal>
        </ul>
      </div>

      <Wave fill="#e8f7d8" variant={2} />
    </section>
  );
}

const VARIANTS = {
  dance: {
    card: "border-orange rounded-[46px_18px_46px_18px] lg:rounded-[64px_22px_64px_22px]",
    title: "text-orange-deep",
  },
  speech: {
    card: "border-sky rounded-[22px_46px_46px_46px] lg:rounded-[26px_64px_64px_64px]",
    title: "text-sky-deep",
  },
} as const;

/**
 * Карточка занятия. Мобильные: иллюстрация-миниатюра слева от заголовка (компактно).
 * Десктоп: иллюстрация сверху. У логопеда — «хвостик» облачка речи.
 */
function ActivityCard({
  variant,
  art,
  title,
  badge,
  description,
  children,
}: {
  variant: keyof typeof VARIANTS;
  art: ReactNode;
  title: string;
  badge?: ReactNode;
  description: string;
  children?: ReactNode;
}) {
  const v = VARIANTS[variant];
  return (
    <article
      className={`relative flex h-full flex-col border-[3px] bg-white/95 p-3 shadow-[0_18px_40px_-24px_rgba(185,85,27,0.6)] transition-transform duration-300 hover:-translate-y-1 lg:p-4 ${v.card}`}
    >
      {variant === "speech" ? (
        <svg aria-hidden="true" className="pointer-events-none absolute -bottom-[22px] left-[16%] h-[26px] w-[40px]" viewBox="0 0 40 26">
          <path d="M2,0 L38,0 L8,24 Z" fill="#ffffff" />
          <path d="M2,1.5 L8,24 L36,1.5" fill="none" stroke="#83ccf4" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      ) : (
        <Deco src={img.ribbon} size={30} className="anim-sway -top-4 -left-2 z-[2]" />
      )}
      <Deco src={variant === "speech" ? img.glowingStar : img.sparkles} size={26} className="anim-twinkle -top-3 -right-2 z-[2]" />
      <div className="grid grid-cols-[118px_1fr] items-center gap-3 lg:block">
        <div className="h-[96px] lg:h-[clamp(150px,25svh,250px)]">{art}</div>
        <div className="min-w-0 lg:mt-3 lg:flex lg:flex-wrap lg:items-center lg:gap-x-3 lg:gap-y-1">
          <h3 className={`font-display text-[22px] leading-tight font-bold lg:text-[28px] ${v.title}`}>{title}</h3>
          {badge && <div className="mt-1 lg:mt-0">{badge}</div>}
        </div>
      </div>
      <p className="mt-2 text-[13.5px] leading-relaxed font-medium text-ink-soft lg:text-[15.5px] short:text-[14.5px] short:leading-snug">{description}</p>
      {children}
    </article>
  );
}

/** Сценка хореографии в форме облака: танцующие дети, радуга, ноты */
function DanceScene({ alt }: { alt: string }) {
  return (
    <div role="img" aria-label={alt} className="relative h-full w-full">
      <Shape shape="mask-cloud" border={0} shadow={false} className="h-full w-full" innerClassName="bg-gradient-to-b from-[#ffe9a8] via-[#fff4d0] to-[#ffe1cf]">
        <span aria-hidden="true" className="deco -bottom-[70%] left-1/2 block aspect-square w-[120%] -translate-x-1/2">
          <Sunburst className="anim-spin-slow inset-0 h-full w-full opacity-80" color="#ffffff" rays={22} />
        </span>
        <span aria-hidden="true" className="deco top-[14%] left-1/2 block w-[60%] -translate-x-1/2">
          <RainbowArc className="!relative block h-auto w-full" opacity={0.75} />
        </span>
        <svg aria-hidden="true" className="deco inset-x-0 bottom-0 h-[26%] w-full" viewBox="0 0 400 100" preserveAspectRatio="none">
          <path d="M0,40 C90,10 200,12 280,30 C340,42 380,36 400,30 L400,100 L0,100 Z" fill="#c4eb9c" />
          <path d="M0,70 C120,48 260,52 400,64 L400,100 L0,100 Z" fill="#a6dd72" />
        </svg>
        <span className="deco bottom-[8%] left-1/2 block aspect-[1.28] h-[74%] -translate-x-1/2">
          <Pic src={img.kidsDancing} size={0} className="anim-bob !h-full !w-full" />
        </span>
        <Deco src={img.star} size={0} className="anim-twinkle delay-1 top-[42%] left-[20%] !size-[8%] max-lg:hidden" />
      </Shape>
      <Deco src={`${A}notes.webp`} size={0} className="anim-note top-[2%] left-[4%] !size-[16%]" />
      <Deco src={`${A}note.webp`} size={0} className="anim-note delay-2 top-[4%] right-[6%] !size-[13%]" />
      <Deco src={`${A}ballet-shoes.webp`} size={0} className="anim-sway delay-2 right-[4%] bottom-[2%] !size-[15%] max-lg:hidden" />
    </div>
  );
}

/** Сценка логопеда в мягкой «капле»: педагог показывает детям книжку, облачко речи, кубики с буквами */
function SpeechScene({ alt }: { alt: string }) {
  return (
    <div role="img" aria-label={alt} className="relative h-full w-full">
      <Shape shape="mask-blob" border={0} shadow={false} className="h-full w-full" innerClassName="bg-gradient-to-b from-[#bfe6fb] via-[#e3f4fd] to-[#fff6cf]">
        <span aria-hidden="true" className="deco -bottom-[70%] left-1/2 block aspect-square w-[120%] -translate-x-1/2">
          <Sunburst className="anim-spin-slow inset-0 h-full w-full opacity-70" color="#ffffff" rays={22} />
        </span>
        <svg aria-hidden="true" className="deco inset-x-0 bottom-0 h-[24%] w-full" viewBox="0 0 400 100" preserveAspectRatio="none">
          <path d="M0,36 C100,12 210,16 300,34 C350,44 380,38 400,32 L400,100 L0,100 Z" fill="#c4eb9c" />
          <path d="M0,70 C120,50 260,54 400,66 L400,100 L0,100 Z" fill="#a6dd72" />
        </svg>
        <span className="deco bottom-[3%] left-1/2 block aspect-[1.21] h-[86%] -translate-x-1/2">
          <Pic src={img.kidsSpeech} size={0} className="!h-full !w-full" />
        </span>
      </Shape>
      <Deco src="/images/contacts/speech.webp" size={0} className="anim-bob top-[0%] right-[4%] !size-[17%]" />
      <Deco src="/images/groups/abc-blocks.webp" size={0} className="anim-bob delay-2 bottom-[0%] left-[2%] !size-[16%] max-lg:hidden" />
      <Deco src={img.butterfly} size={0} className="anim-flutter top-[6%] left-[8%] !size-[11%] max-lg:hidden" />
    </div>
  );
}
