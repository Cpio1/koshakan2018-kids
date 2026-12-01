"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";
import type { Lang } from "@/data/kindergarten";
import { DEFAULT_LANG, HTML_LANG, LANG_STORAGE_KEY, translations, type Dictionary } from "@/data/translations";

/* Язык хранится в localStorage. useSyncExternalStore отдаёт серверу и первому
   рендеру язык по умолчанию (kz), а затем — сохранённый выбор, без ошибок гидрации. */
const listeners = new Set<() => void>();
// Запасной вариант, если localStorage недоступен (например, приватный режим)
let memoryLang: Lang | null = null;

function readLang(): Lang {
  try {
    const v = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (v === "ru" || v === "kz") return v;
  } catch {
    /* ignore */
  }
  return memoryLang ?? DEFAULT_LANG;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === LANG_STORAGE_KEY && cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

type Ctx = { lang: Lang; t: Dictionary; setLang: (l: Lang) => void };
const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => DEFAULT_LANG);

  const setLang = useCallback((l: Lang) => {
    memoryLang = l;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, l);
    } catch {
      /* язык не сохранится, но переключится */
    }
    listeners.forEach((cb) => cb());
  }, []);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: translations[lang] }), [lang, setLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
