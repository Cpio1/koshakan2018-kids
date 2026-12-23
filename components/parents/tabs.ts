import type { KeyboardEvent } from "react";

/** Клавиатура для вкладок (WAI-ARIA Tabs): стрелки, Home и End переключают и переносят фокус */
export function onTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number, select: (i: number) => void) {
  const tabs = e.currentTarget.closest('[role="tablist"]')?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
  if (!tabs?.length) return;
  const next = {
    ArrowRight: (index + 1) % tabs.length,
    ArrowLeft: (index - 1 + tabs.length) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  select(next);
  tabs[next].focus();
}
