import type { GroupAccent } from "@/data/kindergarten";

/** Цветовые акценты карточек: жёлтый, голубой, зелёный, оранжевый */
export const ACCENTS: Record<
  GroupAccent,
  { card: string; window: string; badge: string; text: string; ring: string; hill: string; shadow: string }
> = {
  sun: {
    card: "bg-[#fffaf0]",
    window: "from-[#fff1b8] to-[#ffe07a]",
    badge: "bg-sun text-ink",
    text: "text-sun-deep",
    ring: "ring-sun",
    hill: "#f5c842",
    shadow: "shadow-[0_8px_0_#f0c440,0_18px_34px_-16px_rgba(154,106,0,0.55)]",
  },
  sky: {
    card: "bg-[#f4fbff]",
    window: "from-[#d6f0fb] to-[#9fd9f1]",
    badge: "bg-sky text-ink",
    text: "text-sky-deep",
    ring: "ring-sky",
    hill: "#6fbfe2",
    shadow: "shadow-[0_8px_0_#74c1e3,0_18px_34px_-16px_rgba(31,116,160,0.5)]",
  },
  grass: {
    card: "bg-[#f6fdf0]",
    window: "from-[#e4f7d3] to-[#b5e292]",
    badge: "bg-grass text-ink",
    text: "text-grass-deep",
    ring: "ring-grass",
    hill: "#85c95d",
    shadow: "shadow-[0_8px_0_#7dbd56,0_18px_34px_-16px_rgba(63,138,38,0.5)]",
  },
  orange: {
    card: "bg-[#fff7f0]",
    window: "from-[#ffe6cf] to-[#ffc493]",
    badge: "bg-orange text-ink",
    text: "text-orange-deep",
    ring: "ring-orange",
    hill: "#f59a52",
    shadow: "shadow-[0_8px_0_#f2a15c,0_18px_34px_-16px_rgba(194,90,18,0.5)]",
  },
};
