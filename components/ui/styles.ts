/** Общие классы кнопок */
const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-bold transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-offset-4 whitespace-nowrap";

export const btn = {
  primary: `${base} bg-gradient-to-b from-[#ffe57a] to-sun text-ink shadow-[0_6px_0_#d9b31e,0_12px_24px_-8px_rgba(138,100,0,0.55)] hover:shadow-[0_8px_0_#d9b31e,0_16px_28px_-8px_rgba(138,100,0,0.6)]`,
  secondary: `${base} bg-white text-ink shadow-[0_6px_0_#bfe3f7,0_12px_24px_-10px_rgba(26,108,156,0.35)] ring-2 ring-sky-soft hover:shadow-[0_8px_0_#bfe3f7,0_16px_28px_-10px_rgba(26,108,156,0.4)]`,
  peach: `${base} bg-gradient-to-b from-[#ffc59a] to-orange text-ink shadow-[0_6px_0_#e88d4d,0_12px_24px_-8px_rgba(185,85,27,0.5)]`,
  green: `${base} bg-grass-deep text-white shadow-[0_6px_0_#2d6a1a,0_12px_24px_-10px_rgba(41,73,54,0.5)]`,
  whatsapp: `${base} bg-wa text-white shadow-[0_6px_0_#137a3c,0_12px_24px_-10px_rgba(19,122,60,0.5)]`,
  instagram: `${base} bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white shadow-[0_6px_0_#6a2a91,0_12px_24px_-10px_rgba(129,52,175,0.5)]`,
  sky: `${base} bg-sky-deep text-white shadow-[0_6px_0_#10527a,0_12px_24px_-10px_rgba(26,108,156,0.5)]`,
  size: {
    md: "h-12 px-6 text-[15px]",
    sm: "h-10 px-4 text-sm",
  },
};
