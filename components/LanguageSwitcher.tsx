"use client";

import { LANGS } from "@/data/translations";
import { useLang } from "./LanguageProvider";

/** Компактный переключатель KZ / RU */
export function LanguageSwitcher({ className = "", size = "md" }: { className?: string; size?: "sm" | "md" }) {
  const { lang, setLang, t } = useLang();
  const h = size === "sm" ? "h-8 text-[12px] px-2.5" : "h-9 text-[13px] px-3";
  return (
    <div role="group" aria-label={t.header.language} className={`inline-flex rounded-full bg-sky-soft p-1 ring-1 ring-sky/40 ${className}`}>
      {LANGS.map((l) => {
        const active = l === lang;
        return (
          <button
            key={l}
            type="button"
            lang={l === "kz" ? "kk" : "ru"}
            aria-pressed={active}
            onClick={() => setLang(l)}
            className={`${h} rounded-full font-extrabold tracking-wide transition-colors duration-200 ${
              active ? "bg-white text-sky-deep shadow-sm" : "text-ink-soft hover:text-ink"
            }`}
          >
            {l.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
