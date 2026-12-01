"use client";

import { Baby, Info, Languages, MessageCircleHeart, Phone, Users, UtensilsCrossed } from "lucide-react";
import { kindergarten } from "@/data/kindergarten";
import { scrollToSection } from "@/lib/scroll";
import { Deco, FlowerRow, Hills, img } from "./Decorations";
import { HeroScene } from "./hero/HeroScene";
import { useLang } from "./LanguageProvider";
import { WhatsAppIcon } from "./ui/BrandIcons";
import { btn } from "./ui/styles";

const FACT_ICONS = [Baby, Users, UtensilsCrossed, Languages];
const FACT_TONES = [
  "bg-sun-soft text-sun-deep ring-sun",
  "bg-sky-soft text-sky-deep ring-sky",
  "bg-orange-soft text-orange-deep ring-orange",
  "bg-mint text-grass-deep ring-grass",
];

/** Главный экран: отдельные композиции для десктопа и мобильных */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="hero-screen relative isolate flex flex-col overflow-hidden bg-gradient-to-b from-[#8fd4f1] via-[#c9ecfa] to-[#eefaf0]"
    >
      <SkyDecor />
      <DesktopHero />
      <MobileHero />
      <Hills last="#ddf5c8" className="h-[70px] sm:h-[90px] lg:h-[120px]" />
      <FlowerRow
        className="hidden sm:block"
        items={[
          { src: img.tulip, size: 30, left: "3%", bottom: 26 },
          { src: img.blossom, size: 24, left: "9%", bottom: 16, delay: 2 },
          { src: img.clover, size: 22, left: "47%", bottom: 12, delay: 1 },
          { src: img.hibiscus, size: 26, left: "55%", bottom: 22, delay: 3 },
          { src: img.tulip, size: 26, left: "93%", bottom: 22, delay: 1 },
          { src: img.blossom, size: 22, left: "86%", bottom: 12 },
        ]}
      />
    </section>
  );
}

/** Небо: облака, птичка, воздушный змей */
function SkyDecor() {
  return (
    <>
      <Deco src={img.cloud} size={70} eager className="anim-drift-slow top-[2%] left-[44%] opacity-80" />
      <Deco src={img.cloud} size={84} eager className="anim-drift top-[6%] right-[3%] opacity-90 max-lg:hidden" />
      <Deco src={img.bird} size={34} eager className="anim-flutter top-[9%] left-[34%] max-lg:hidden" />
      <Deco src={img.kite} size={52} eager className="anim-sway top-[14%] right-[46%] max-xl:hidden" />
      <Deco src={img.tree} size={92} eager className="bottom-[38px] -left-[14px] z-[1] max-lg:hidden" />
      <Deco src={img.fir} size={64} eager className="right-[1%] bottom-[46px] z-[1] max-lg:hidden" />
    </>
  );
}

function Title({ mobile = false }: { mobile?: boolean }) {
  const { lang } = useLang();
  return (
    <h1 id={mobile ? undefined : "hero-title"} className="font-display font-bold text-ink">
      <span
        className={`mb-1.5 inline-block rounded-full bg-white/80 font-extrabold tracking-wider text-grass-deep ring-1 ring-grass/40 ${
          mobile ? "px-2.5 py-0.5 text-[12px]" : "px-3 py-1 text-[15px]"
        }`}
      >
        {kindergarten.legalForm[lang]}
      </span>
      <span
        className={`block leading-[1.04] tracking-tight [text-shadow:0_3px_0_rgba(255,255,255,0.9)] ${
          mobile ? "text-[clamp(1.95rem,9.4vw,3rem)]" : "text-h1"
        }`}
      >
        <span className="text-grass-deep">«Қошақан</span>
        <span className="text-orange-deep">-2018»</span>
      </span>
      <span className={`mt-1 block leading-tight ${mobile ? "text-[clamp(1.05rem,4.8vw,1.5rem)]" : "text-[clamp(1.4rem,1rem+1.1vw,2.1rem)]"}`}>
        {kindergarten.kind[lang]}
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
            className={`flex items-center gap-1.5 rounded-full bg-white/85 font-bold text-ink ring-1 ring-white ${
              mobile ? "px-2 py-1 text-[12px] leading-tight" : "py-1.5 pr-3.5 pl-1.5 text-[14px]"
            }`}
          >
            <span className={`grid shrink-0 place-items-center rounded-full ring-1 ${FACT_TONES[i]} ${mobile ? "size-6" : "size-7"}`}>
              <Icon className={mobile ? "size-3.5" : "size-4"} aria-hidden="true" />
            </span>
            {f}
          </li>
        );
      })}
    </ul>
  );
}

function DesktopHero() {
  const { t } = useLang();
  return (
    <div className="relative z-[2] mx-auto hidden w-full max-w-[1240px] flex-1 grid-cols-[1.05fr_1fr] items-center gap-10 px-8 pt-4 pb-[108px] lg:grid xl:gap-16 xl:px-10">
      <div>
        <p className="text-hand flex items-center gap-2 text-[1.9rem] leading-none text-sky-deep">
          {t.hero.greeting}
          <Deco src={img.sparkles} size={28} eager className="anim-twinkle !relative" />
        </p>
        <div className="mt-2">
          <Title />
        </div>
        <p className="text-hand mt-3 text-[clamp(1.5rem,1rem+1vw,2.1rem)] leading-tight text-orange-deep">{t.hero.subtitle}</p>
        <p className="mt-3 max-w-[560px] text-[clamp(15px,0.7rem+0.45vw,17.5px)] leading-relaxed font-medium text-ink-soft">
          {t.hero.description}
        </p>
        <div className="mt-5">
          <Facts />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#contacts"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contacts");
            }}
            className={`${btn.primary} ${btn.size.md}`}
          >
            <MessageCircleHeart className="size-5" aria-hidden="true" />
            {t.hero.contact}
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
      <div className="mx-auto w-full max-w-[min(560px,calc((100svh-var(--header-h)-170px)*1.2))]">
        <HeroScene variant="desktop" alt={t.hero.illustrationAlt} photoAlt={t.hero.photoAlt} hoursLabel={t.hero.hours} />
      </div>
    </div>
  );
}

function MobileHero() {
  const { t } = useLang();
  return (
    <div className="relative z-[2] mx-auto flex w-full max-w-[640px] flex-1 flex-col justify-center px-4 pt-3 pb-[74px] sm:px-6 sm:pb-[96px] lg:hidden">
      <p className="text-hand text-[1.35rem] leading-none text-sky-deep">{t.hero.greeting}</p>
      <div className="mt-1">
        <Title mobile />
      </div>
      <p className="text-hand mt-1 text-[1.25rem] leading-tight text-orange-deep">{t.hero.subtitle}</p>

      <div className="mx-auto mt-3 w-full max-w-[min(100%,calc((100svh-var(--header-h))*0.5))] [@media(max-height:620px)]:mt-2 [@media(max-height:620px)]:max-w-[min(100%,calc((100svh-var(--header-h))*0.42))]">
        <HeroScene variant="mobile" alt={t.hero.illustrationAlt} photoAlt={t.hero.photoAlt} hoursLabel={t.hero.hours} />
      </div>

      <p className="mt-4 text-[14px] leading-snug font-medium text-ink-soft [@media(max-height:620px)]:mt-3 [@media(max-height:620px)]:text-[13px]">{t.hero.descriptionShort}</p>
      <div className="mt-2.5">
        <Facts mobile />
      </div>
      <div className="mt-3.5 grid grid-cols-2 gap-2">
        <a href={kindergarten.phone.tel} className={`${btn.primary} h-11 px-3 text-[14px]`}>
          <Phone className="size-4" aria-hidden="true" />
          {t.hero.call}
        </a>
        <a
          href={kindergarten.phone.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn.whatsapp} h-11 px-3 text-[14px]`}
        >
          <WhatsAppIcon className="size-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
