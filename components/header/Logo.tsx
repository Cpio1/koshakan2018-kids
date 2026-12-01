"use client";

import { kindergarten } from "@/data/kindergarten";
import { scrollToSection } from "@/lib/scroll";
import { asset } from "@/lib/asset";
import { useLang } from "../LanguageProvider";

/** Логотип: круглое фото Қошақан (фрагмент эмблемы main-page) + название. Клик возвращает к главному экрану. */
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
      <span className="relative block size-11 shrink-0 rounded-full bg-gradient-to-b from-white to-sun-soft p-[3px] shadow-[0_4px_12px_-4px_rgba(138,100,0,0.45)] ring-2 ring-sun transition-transform duration-300 group-hover:rotate-[-6deg] lg:size-[52px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/images/logo/koshakan.webp")}
          alt=""
          width={96}
          height={96}
          loading="eager"
          decoding="async"
          draggable={false}
          className="block size-full rounded-full bg-white object-cover object-[50%_40%]"
        />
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
