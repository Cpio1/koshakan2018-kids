"use client";

import { useEffect, useState } from "react";
import { Menu, MessageCircleHeart } from "lucide-react";
import { SECTION_IDS } from "@/data/translations";
import { scrollToSection } from "@/lib/scroll";
import { Logo } from "./header/Logo";
import { useActiveSection } from "./header/useActiveSection";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLang } from "./LanguageProvider";
import { MobileMenu } from "./MobileMenu";
import { btn } from "./ui/styles";

/** Фиксированная шапка: отдельные композиции для десктопа и мобильных */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 h-[var(--header-h)] px-2 pt-2 sm:px-3 lg:px-5 lg:pt-3">
        <div
          className={`mx-auto flex h-full max-w-[1320px] items-center rounded-[22px] bg-[#fffdf6]/95 px-3 ring-1 ring-[#f6ecd0] backdrop-blur-md transition-shadow duration-300 lg:rounded-full lg:px-4 ${
            scrolled
              ? "shadow-[0_10px_30px_-12px_rgba(41,73,54,0.35)]"
              : "shadow-[0_6px_20px_-12px_rgba(41,73,54,0.25)]"
          }`}
        >
          <DesktopHeader active={active} />
          <MobileHeader onOpen={() => setMenuOpen(true)} menuOpen={menuOpen} />
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} active={active} />
    </>
  );
}

function DesktopHeader({ active }: { active: string | null }) {
  const { t } = useLang();
  return (
    <div className="hidden h-full w-full items-center gap-2 lg:flex xl:gap-3">
      <Logo />
      <nav aria-label={t.header.nav} className="mx-auto">
        <ul className="flex items-center min-[1360px]:gap-1">
          {SECTION_IDS.map((id) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(id);
                  }}
                  className={`block rounded-full px-1 py-2 text-[13px] font-bold whitespace-nowrap transition-colors duration-200 xl:px-2 xl:text-[14px] min-[1360px]:px-3.5 min-[1360px]:text-[15px] ${
                    isActive
                      ? "bg-sun-soft text-ink ring-1 ring-sun"
                      : "text-ink-soft hover:bg-sky-soft hover:text-ink"
                  }`}
                >
                  {t.nav[id]}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="flex shrink-0 items-center gap-2">
        <LanguageSwitcher />
        <a
          href="#contacts"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("contacts");
          }}
          className={`${btn.primary} h-10 px-4 text-[14px]`}
        >
          <MessageCircleHeart className="size-[18px]" aria-hidden="true" />
          <span className="hidden xl:inline">{t.header.contact}</span>
          <span className="sr-only xl:hidden">{t.header.contact}</span>
        </a>
      </div>
    </div>
  );
}

function MobileHeader({ onOpen, menuOpen }: { onOpen: () => void; menuOpen: boolean }) {
  const { t } = useLang();
  return (
    <div className="flex h-full w-full items-center justify-between gap-2 lg:hidden">
      <Logo compact />
      <div className="flex items-center gap-2">
        <LanguageSwitcher size="sm" className="max-[359px]:hidden" />
        <button
          type="button"
          onClick={onOpen}
          aria-label={t.header.openMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="grid size-10 place-items-center rounded-full bg-sun text-ink shadow-[0_4px_0_#d9b31e] transition-transform active:translate-y-0.5"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
