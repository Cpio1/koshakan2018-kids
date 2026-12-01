"use client";

import type React from "react";
import { Baby, Info, Languages, Phone, Users, UtensilsCrossed } from "lucide-react";
import { kindergarten } from "@/data/kindergarten";
import { scrollToSection } from "@/lib/scroll";
import { Deco, FlowerRow, Hills, Sunburst, img } from "./Decorations";
import { HeroScene, photoRatio } from "./hero/HeroScene";
import { useLang } from "./LanguageProvider";
import { WhatsAppIcon } from "./ui/BrandIcons";
import { btn } from "./ui/styles";

const FACT_ICONS = [Baby, Users, UtensilsCrossed, Languages];
const FACT_TONES = [
  "bg-sun text-ink",
  "bg-sky text-ink",
  "bg-orange text-ink",
  "bg-grass text-ink",
];
/** Цвета слов эмоционального заголовка */
const WORD_COLORS = ["text-[#2f8a3a]", "text-[#e0661f]", "text-[#1a78bd]", "text-[#d13f69]", "text-[#2f8a3a]"];

/** Главный экран: отдельные композиции для десктопа и мобильных */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="hero-screen relative isolate flex flex-col overflow-hidden bg-gradient-to-b from-[#86cff5] via-[#c6ebfc] to-[#fff4d6]"
    >
      <SkyDecor />
      <DesktopHero />
      <MobileHero />
      <Hills last="#fff8e7" className="h-[64px] sm:h-[90px] lg:h-[120px]" />
      <FlowerRow
        className="hidden sm:block"
        items={[
          { src: img.tulip, size: 30, left: "3%", bottom: 22 },
          { src: img.whiteFlower, size: 24, left: "8%", bottom: 12, delay: 2 },
          { src: img.sunflower, size: 34, left: "14%", bottom: 26, delay: 1 },
          { src: img.blossom, size: 22, left: "47%", bottom: 10, delay: 1 },
          { src: img.hibiscus, size: 26, left: "54%", bottom: 20, delay: 3 },
          { src: img.rose, size: 24, left: "80%", bottom: 12 },
          { src: img.tulip, size: 28, left: "88%", bottom: 22, delay: 1 },
          { src: img.whiteFlower, size: 22, left: "94%", bottom: 12, delay: 2 },
        ]}
      />
    </section>
  );
}

/** Небо: солнечные лучи, облака, воздушный змей, пузыри */
function SkyDecor() {
  return (
    <>
      <span aria-hidden="true" className="deco -top-[260px] -left-[220px] block size-[620px] max-lg:hidden">
        <Sunburst className="anim-spin-slow inset-0 h-full w-full opacity-50" color="#ffffff" rays={22} />
      </span>
      <div aria-hidden="true" className="deco mask-cloud top-[52%] -left-20 h-[150px] w-[260px] bg-white/45 max-lg:hidden" />
      <div aria-hidden="true" className="deco mask-sun top-[38%] left-[52%] size-[46px] bg-sun/50 max-xl:hidden" />
      <div aria-hidden="true" className="deco shape-drop top-[64%] left-[49%] size-[30px] bg-pink/50 max-xl:hidden" />
      <Deco src={img.cloud} size={74} eager className="anim-drift-slow top-[3%] left-[40%] opacity-90 max-lg:hidden" />
      <Deco src={img.cloud} size={58} eager className="anim-drift top-[5%] right-[2%] opacity-90" />
      <Deco src={img.kite} size={50} eager className="anim-sway top-[10%] left-[47%] max-xl:hidden" />
      <Deco src={img.bubbles} size={44} eager className="anim-float top-[44%] left-[46%] opacity-80 max-xl:hidden" />
      <Deco src={img.tree} size={88} eager className="bottom-[40px] -left-[10px] z-[1] max-lg:hidden" />
      <Deco src={img.tree} size={64} eager className="right-[1%] bottom-[52px] z-[1] max-lg:hidden" />
    </>
  );
}

function Title({ mobile = false }: { mobile?: boolean }) {
  const { lang, t } = useLang();
  const words = t.hero.subtitle.split(" ");
  return (
    <h1 id={mobile ? undefined : "hero-title"} className="font-display font-bold text-ink">
      <span
        className={`inline-block rounded-full bg-white/85 font-bold text-grass-deep shadow-[0_4px_14px_-6px_rgba(41,73,54,0.35)] ring-2 ring-white ${
          mobile ? "px-3 py-1 text-[12.5px] leading-tight" : "px-4 py-1.5 text-[clamp(14px,0.6rem+0.5vw,17px)]"
        }`}
      >
        {kindergarten.name[lang]}
      </span>
      <span
        className={`text-sticker mt-2 block leading-[1.06] tracking-tight ${
          mobile ? "text-[clamp(1.75rem,8.4vw,2.6rem)]" : "text-[clamp(2.3rem,0.4rem+3.6svh+1.6vw,4.3rem)]"
        }`}
      >
        {words.map((w, i) => (
          <span key={i} className={WORD_COLORS[i % WORD_COLORS.length]}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </h1>
  );
}

function Facts({ mobile = false }: { mobile?: boolean }) {
  const { t } = useLang();
  return (
    <ul className={mobile ? "grid grid-cols-2 gap-1.5" : "flex flex-wrap gap-2"}>
      {t.hero.facts.map((f, i) => {
        const Icon = FACT_ICONS[i];
        return (
          <li
            key={i}
            className={`flex items-center gap-1.5 rounded-full bg-white/90 font-bold text-ink shadow-[0_4px_12px_-6px_rgba(41,73,54,0.3)] ${
              mobile ? "px-1.5 py-1 text-[12px] leading-tight" : "py-1 pr-3.5 pl-1 text-[14px] xl:text-[15px]"
            }`}
          >
            <span className={`grid shrink-0 place-items-center rounded-full ${FACT_TONES[i]} ${mobile ? "size-6" : "size-7"}`}>
              <Icon className={mobile ? "size-3.5" : "size-4"} aria-hidden="true" />
            </span>
            {f}
          </li>
        );
      })}
    </ul>
  );
}

function Greeting({ mobile = false }: { mobile?: boolean }) {
  const { t } = useLang();
  return (
    <p
      className={`text-hand inline-flex items-center gap-1.5 rounded-full bg-sun/90 text-ink shadow-[0_4px_0_#d9b31e] ${
        mobile ? "px-3 py-0.5 text-[1.05rem]" : "px-4 py-1 text-[1.45rem]"
      }`}
    >
      {t.hero.greeting}
      <span aria-hidden="true" className={`relative inline-block ${mobile ? "size-4" : "size-6"}`}>
        <Deco src={img.sparkles} size={mobile ? 16 : 24} eager className="anim-twinkle inset-0" />
      </span>
    </p>
  );
}

function DesktopHero() {
  const { t } = useLang();
  return (
    <div className="relative z-[2] mx-auto hidden w-full max-w-[1280px] flex-1 grid-cols-[1.08fr_1fr] items-center gap-10 px-8 pt-4 pb-[110px] lg:grid xl:gap-14 xl:px-10">
      <div>
        <Greeting />
        <div className="mt-3">
          <Title />
        </div>
        <p className="mt-3 max-w-[600px] text-[clamp(15px,0.7rem+0.45vw,17.5px)] leading-relaxed font-semibold text-ink-soft">
          {t.hero.description}
        </p>
        <div className="mt-4">
          <Facts />
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={kindergarten.phone.tel} className={`${btn.primary} ${btn.size.md}`}>
            <Phone className="size-5" aria-hidden="true" />
            {t.hero.call}
          </a>
          <a href={kindergarten.phone.whatsapp} target="_blank" rel="noopener noreferrer" className={`${btn.whatsapp} ${btn.size.md}`}>
            <WhatsAppIcon className="size-5" />
            WhatsApp
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("about");
            }}
            className={`${btn.secondary} ${btn.size.md}`}
          >
            <Info className="size-5" aria-hidden="true" />
            {t.hero.about}
          </a>
        </div>
      </div>
      <div
        className="mx-auto w-full max-w-[min(580px,calc((100svh-var(--header-h)-170px)*var(--hr)))] min-[1600px]:max-w-[min(660px,calc((100svh-var(--header-h)-170px)*var(--hr)))]"
        style={{ "--hr": photoRatio ?? 1.2 } as React.CSSProperties}
      >
        <HeroScene variant="desktop" alt={t.hero.illustrationAlt} photoAlt={t.hero.photoAlt} hoursLabel={t.hero.hours} />
      </div>
    </div>
  );
}

function MobileHero() {
  const { t } = useLang();
  return (
    <div className="relative z-[2] mx-auto flex w-full max-w-[640px] flex-1 flex-col justify-center px-4 pt-3 pb-[64px] sm:px-6 sm:pb-[92px] lg:hidden">
      <div className="flex justify-center">
        <Greeting mobile />
      </div>
      <div className="mt-2 text-center">
        <Title mobile />
      </div>

      <div
        className="mx-auto mt-4 w-full max-w-[min(100%,calc((100svh-var(--header-h))*0.31*var(--hr)))] [@media(max-height:620px)]:mt-3 [@media(max-height:620px)]:max-w-[min(100%,calc((100svh-var(--header-h))*0.25*var(--hr)))]"
        style={{ "--hr": photoRatio ?? 1.6 } as React.CSSProperties}
      >
        <HeroScene variant="mobile" alt={t.hero.illustrationAlt} photoAlt={t.hero.photoAlt} hoursLabel={t.hero.hours} />
      </div>

      <p className="mt-4 text-center text-[14px] leading-snug font-semibold text-ink-soft [@media(max-height:620px)]:mt-3 [@media(max-height:620px)]:text-[13px]">
        {t.hero.descriptionShort}
      </p>
      <div className="mt-2.5">
        <Facts mobile />
      </div>
      <div className="mt-3.5 grid grid-cols-2 gap-2">
        <a href={kindergarten.phone.tel} className={`${btn.primary} h-11 px-3 text-[14px]`}>
          <Phone className="size-4" aria-hidden="true" />
          {t.hero.call}
        </a>
        <a href={kindergarten.phone.whatsapp} target="_blank" rel="noopener noreferrer" className={`${btn.whatsapp} h-11 px-3 text-[14px]`}>
          <WhatsAppIcon className="size-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
