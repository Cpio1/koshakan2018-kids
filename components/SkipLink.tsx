"use client";

import { useLang } from "./LanguageProvider";

export function SkipLink() {
  const { t } = useLang();
  return (
    <a
      href="#about"
      className="sr-only z-[70] rounded-full bg-white px-4 py-2 font-bold text-ink shadow-lg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      {t.skipLink}
    </a>
  );
}
