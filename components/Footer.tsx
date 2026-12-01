"use client";

import { ArrowUp, Phone } from "lucide-react";
import { kindergarten } from "@/data/kindergarten";
import { scrollToSection } from "@/lib/scroll";
import { Pic } from "./Decorations";
import { useLang } from "./LanguageProvider";
import { InstagramIcon } from "./ui/BrandIcons";

/** Компактный footer — продолжение контактного раздела (тёмно-зелёная «земля» под холмами) */
export function Footer() {
  const { t, lang } = useLang();
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-3 px-4 pt-3 pb-[max(16px,env(safe-area-inset-bottom))] text-center sm:px-6 lg:flex-row lg:justify-between lg:gap-6 lg:px-10 lg:pt-2 lg:pb-5 lg:text-left">
        <div className="flex items-center gap-2.5">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_50%_35%,#fff6cf,#f9d849)] ring-2 ring-white">
            <Pic src="/images/decorations/sun-face.webp" size={30} />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[16px] font-bold">
              Қошақан<span className="text-sun">-2018</span>
            </span>
            <span className="block text-[12.5px] font-semibold text-white/75">{kindergarten.name[lang]}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[14px] font-bold">
          <a href={kindergarten.phone.tel} className="inline-flex items-center gap-1.5 hover:text-sun">
            <Phone className="size-4 text-sun" aria-hidden="true" />
            {kindergarten.phone.display}
          </a>
          <a
            href={kindergarten.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-sun"
          >
            <InstagramIcon className="size-4 text-pink" />
            {kindergarten.instagram.handle}
          </a>
        </div>

        <div className="flex items-center gap-3">
          <p className="text-[12.5px] font-semibold text-white/75">
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {kindergarten.name[lang]}. {t.footer.rights}
          </p>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("top");
            }}
            aria-label={t.footer.toTop}
            className="grid size-10 shrink-0 place-items-center rounded-full bg-sun text-ink shadow-[0_4px_0_#d9b31e] transition-transform hover:-translate-y-0.5"
          >
            <ArrowUp className="size-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
