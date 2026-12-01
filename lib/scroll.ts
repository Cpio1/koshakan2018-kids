"use client";

import { useEffect } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Плавная прокрутка к разделу. Отступ под фиксированную шапку задаётся
 * через scroll-padding-top у <html> (globals.css), поэтому заголовок не перекрывается.
 */
export function scrollToSection(id: string) {
  const run = () => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      history.replaceState(null, "", window.location.pathname + window.location.search);
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };
  // Ждём кадр, чтобы блокировка прокрутки (меню) успела сняться
  requestAnimationFrame(() => requestAnimationFrame(run));
}

/* Блокировка фоновой прокрутки (меню, lightbox). Счётчик позволяет вкладывать блокировки. */
let locks = 0;

export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    if (locks === 0) {
      root.classList.add("scroll-locked");
    }
    locks += 1;
    return () => {
      locks -= 1;
      if (locks === 0) root.classList.remove("scroll-locked");
    };
  }, [active]);
}
