"use client";

import { useEffect, useRef } from "react";
import {
  Apple,
  Camera,
  FolderOpen,
  HandHeart,
  Heart,
  Music,
  Phone,
  Send,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { kindergarten } from "@/data/kindergarten";
import { SECTION_IDS, type SectionId } from "@/data/translations";
import { scrollToSection, useScrollLock } from "@/lib/scroll";
import { Deco, img } from "./Decorations";
import { Logo } from "./header/Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLang } from "./LanguageProvider";
import { WhatsAppIcon } from "./ui/BrandIcons";
import { btn } from "./ui/styles";

const ICONS: Record<SectionId, { icon: LucideIcon; tone: string }> = {
  about: { icon: Heart, tone: "bg-pink-soft text-pink-deep" },
  groups: { icon: Users, tone: "bg-sky-soft text-sky-deep" },
  nutrition: { icon: Apple, tone: "bg-sun-soft text-sun-deep" },
  activities: { icon: Music, tone: "bg-orange-soft text-orange-deep" },
  parents: { icon: HandHeart, tone: "bg-pink-soft text-pink-deep" },
  gallery: { icon: Camera, tone: "bg-mint text-grass-deep" },
  documents: { icon: FolderOpen, tone: "bg-sky-soft text-sky-deep" },
  contacts: { icon: Send, tone: "bg-orange-soft text-orange-deep" },
};

/** Мобильное меню: выезжающая панель со всеми разделами, языком и кнопками связи */
export function MobileMenu({ open, onClose, active }: { open: boolean; onClose: () => void; active: string | null }) {
  const { t } = useLang();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      prev?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  // Закрываем меню при переходе на десктопную ширину
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && onClose();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [open, onClose]);

  const go = (id: string) => {
    onClose();
    scrollToSection(id);
  };

  return (
    <div
      className={`fixed inset-0 z-50 lg:hidden ${open ? "visible" : "invisible"}`}
      aria-hidden={!open}
      inert={!open}
    >
      <div
        className={`absolute inset-0 bg-ink/40 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      />
      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.header.menu}
        className={`absolute top-0 right-0 flex h-full max-h-dvh w-[min(88vw,380px)] flex-col overflow-hidden rounded-l-[32px] bg-gradient-to-b from-sky-soft via-[#fffdf6] to-sun-soft shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="relative z-10 flex items-center justify-between px-4 pt-3 pb-2">
          <Logo compact onNavigate={onClose} />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.header.closeMenu}
            className="grid size-10 place-items-center rounded-full bg-white text-ink shadow-[0_4px_0_#bfe3f7] ring-1 ring-sky-soft"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label={t.header.nav} className="relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-3">
          <ul className="grid gap-1">
            {SECTION_IDS.map((id, i) => {
              const { icon: Icon, tone } = ICONS[id];
              const isActive = active === id;
              return (
                <li
                  key={id}
                  className={`transition-[opacity,transform] duration-300 ${open ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"}`}
                  style={{ transitionDelay: open ? `${60 + i * 35}ms` : "0ms" }}
                >
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(id);
                    }}
                    aria-current={isActive ? "true" : undefined}
                    className={`flex items-center gap-3 rounded-2xl px-3 py-1.5 text-[15.5px] font-bold transition-colors ${
                      isActive ? "bg-white text-ink shadow-sm ring-2 ring-sun" : "text-ink-soft active:bg-white/70"
                    }`}
                  >
                    <span className={`grid size-8 place-items-center rounded-xl ${tone}`}>
                      <Icon className="size-[18px]" aria-hidden="true" />
                    </span>
                    {t.nav[id]}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-white/80 px-3 py-2.5 ring-1 ring-sky/30">
            <span className="text-sm font-bold text-ink-soft">{t.header.language}</span>
            <LanguageSwitcher />
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <a href={kindergarten.phone.tel} className={`${btn.primary} ${btn.size.sm} px-3`}>
              <Phone className="size-4" aria-hidden="true" />
              {t.hero.call}
            </a>
            <a
              href={kindergarten.phone.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn.whatsapp} ${btn.size.sm} px-3`}
            >
              <WhatsAppIcon className="size-4" />
              WhatsApp
            </a>
          </div>
          <p className="mt-2 text-center text-sm font-bold text-ink-soft">
            {kindergarten.phone.display} · {kindergarten.hours}
          </p>
        </nav>

        {/* Цветочная полянка внизу меню */}
        <div aria-hidden="true" className="relative h-[74px] shrink-0">
          <svg className="deco inset-x-0 bottom-0 h-[50px] w-full" viewBox="0 0 400 60" preserveAspectRatio="none">
            <path d="M0,26 C80,4 160,8 240,24 C310,38 360,30 400,18 L400,60 L0,60 Z" fill="#c4eb9c" />
            <path d="M0,42 C100,28 220,30 400,40 L400,60 L0,60 Z" fill="#a6dd72" />
          </svg>
          <Deco src={img.tulip} size={30} className="anim-sway bottom-[16px] left-[8%]" />
          <Deco src={img.whiteFlower} size={24} className="anim-sway delay-2 bottom-[10px] left-[22%]" />
          <Deco src={img.sunflower} size={36} className="anim-sway delay-1 bottom-[18px] left-[40%]" />
          <Deco src={img.hibiscus} size={26} className="anim-sway delay-3 bottom-[12px] left-[60%]" />
          <Deco src={img.blossom} size={24} className="anim-sway bottom-[14px] right-[8%]" />
          <Deco src={img.butterfly} size={26} className="anim-flutter top-[0px] right-[26%]" />
          <Deco src={img.ladybug} size={18} className="anim-hop bottom-[8px] left-[32%]" />
        </div>
      </div>
    </div>
  );
}
