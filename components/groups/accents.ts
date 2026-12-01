import type { GroupAccent } from "@/data/kindergarten";

/** Цветовые палитры: жёлтая, голубая, зелёная, персиковая */
export const ACCENTS: Record<
  GroupAccent,
  { card: string; window: string; badge: string; text: string; ring: string; hill: string; shadow: string; ray: string; shape: string }
> = {
  sun: {
    card: "bg-[#fffbea]",
    window: "from-[#fff3b8] to-[#f9d849]",
    badge: "bg-sun text-ink",
    text: "text-sun-deep",
    ring: "ring-sun",
    hill: "#f2c829",
    shadow: "shadow-[0_8px_0_#ecc832,0_18px_34px_-16px_rgba(138,100,0,0.55)]",
    ray: "#fffbe6",
    shape: "rounded-[44px_44px_26px_34px]",
  },
  sky: {
    card: "bg-[#f3fbff]",
    window: "from-[#d9f1fd] to-[#83ccf4]",
    badge: "bg-sky text-ink",
    text: "text-sky-deep",
    ring: "ring-sky",
    hill: "#5fb8e8",
    shadow: "shadow-[0_8px_0_#6cbfec,0_18px_34px_-16px_rgba(26,108,156,0.5)]",
    ray: "#f2fbff",
    shape: "rounded-[26px_44px_34px_26px]",
  },
  grass: {
    card: "bg-[#f6fdee]",
    window: "from-[#e6f8d2] to-[#a6dd72]",
    badge: "bg-grass text-ink",
    text: "text-grass-deep",
    ring: "ring-grass",
    hill: "#86c95a",
    shadow: "shadow-[0_8px_0_#92cf5f,0_18px_34px_-16px_rgba(61,127,34,0.5)]",
    ray: "#f6fdee",
    shape: "rounded-[44px_30px_44px_26px]",
  },
  orange: {
    card: "bg-[#fff7f0]",
    window: "from-[#ffe7d4] to-[#ffaf75]",
    badge: "bg-orange text-ink",
    text: "text-orange-deep",
    ring: "ring-orange",
    hill: "#f5955a",
    shadow: "shadow-[0_8px_0_#f59d5f,0_18px_34px_-16px_rgba(185,85,27,0.5)]",
    ray: "#fff6ee",
    shape: "rounded-[30px_44px_26px_44px]",
  },
};
