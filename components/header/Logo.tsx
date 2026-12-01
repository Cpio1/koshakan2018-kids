"use client";

import { kindergarten } from "@/data/kindergarten";
import { scrollToSection } from "@/lib/scroll";
import { Pic } from "../Decorations";
import { useLang } from "../LanguageProvider";

/** Логотип: маленький барашек (связь с названием «Қошақан») + название. Клик возвращает к главному экрану. */
export function Logo({ compact = false, onNavigate }: { compact?: boolean; onNavigate?: () => void }) {
  const { lang, t } = useLang();
  return (
    <a
      href="#top"
      aria-label={`${kindergarten.shortName} — ${t.header.home}`}
      onClick={(e) => {
        e.preventDefault();
        onNavigate?.();
        scrollToSection("top");
      }}
      className="group flex shrink-0 items-center gap-2"
    >
      <span className="relative grid size-10 place-items-center rounded-full bg-[radial-gradient(circle_at_50%_35%,#fff6cf,#f9d849)] ring-[3px] ring-white shadow-[0_4px_12px_-4px_rgba(138,100,0,0.45)] transition-transform duration-300 group-hover:rotate-[-6deg] lg:size-12">
        <Pic src="/images/mascots/ewe.webp" size={compact ? 26 : 30} eager />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[18px] font-bold tracking-tight text-grass-deep lg:text-[21px]">
          Қошақан<span className="text-orange-deep">-2018</span>
        </span>
        <span className="mt-1 hidden text-[11px] font-bold text-ink-soft xl:block">{kindergarten.kind[lang]}</span>
      </span>
    </a>
  );
}
