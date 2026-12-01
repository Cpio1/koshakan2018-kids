import type { Group } from "@/data/kindergarten";
import { Pic, Sunburst } from "../Decorations";
import { ACCENTS } from "./accents";

/** Иллюстрация группы: игрушки и предметы возраста в «окошке»-арке с солнечными лучами */
export function GroupArt({ group, size }: { group: Group; size: "lg" | "sm" }) {
  const a = ACCENTS[group.accent];
  const big = size === "lg";
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-gradient-to-b ${a.window} ${
        big ? `h-[clamp(118px,18svh,168px)] ${a.window_shape}` : `h-[84px] ${a.window_shape === "mask-cloud" || a.window_shape === "mask-wavy" ? a.window_shape : "rounded-t-[60px] rounded-b-[18px]"}`
      }`}
    >
      <span className="deco -bottom-[60%] left-1/2 block aspect-square w-[150%] -translate-x-1/2">
        <Sunburst className="inset-0 h-full w-full opacity-70" color={a.ray} rays={16} />
      </span>
      <svg className="deco inset-x-0 bottom-0 h-[30%] w-full" viewBox="0 0 200 50" preserveAspectRatio="none">
        <path d="M0,22 C50,0 120,4 200,20 L200,50 L0,50 Z" fill={a.hill} opacity="0.6" />
        <path d="M0,36 C60,22 140,24 200,34 L200,50 L0,50 Z" fill="#ffffff" opacity="0.75" />
      </svg>
      <div className="absolute inset-x-0 bottom-[8%] flex items-end justify-center">
        <Pic src={group.art.main} size={0} className={`anim-bob ${big ? "!size-[min(104px,64%)] max-h-[72%]" : "!size-[56px]"}`} />
      </div>
      <Pic
        src={group.art.side[0]}
        size={0}
        className={`anim-sway absolute bottom-[8%] ${big ? "left-[10%] !size-[clamp(34px,5.4svh,48px)]" : "left-[7%] !size-[30px]"}`}
      />
      <Pic
        src={group.art.side[1]}
        size={0}
        className={`anim-sway delay-2 absolute bottom-[8%] ${big ? "right-[10%] !size-[clamp(34px,5.4svh,48px)]" : "right-[7%] !size-[30px]"}`}
      />
    </div>
  );
}
