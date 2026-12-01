import type { Group } from "@/data/kindergarten";
import { Pic, img } from "../Decorations";
import { ACCENTS } from "./accents";

/** Иллюстрация группы: барашек с предметом на маленьком холмике в «окошке» */
export function GroupArt({ group, size }: { group: Group; size: "lg" | "sm" }) {
  const a = ACCENTS[group.accent];
  const big = size === "lg";
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-gradient-to-b ${a.window} ${
        big ? "h-[clamp(120px,19svh,170px)] rounded-t-[999px] rounded-b-[26px]" : "h-[86px] rounded-t-[60px] rounded-b-[18px]"
      }`}
    >
      <svg className="deco inset-x-0 bottom-0 h-[34%] w-full" viewBox="0 0 200 50" preserveAspectRatio="none">
        <path d="M0,22 C50,0 120,4 200,20 L200,50 L0,50 Z" fill={a.hill} opacity="0.55" />
        <path d="M0,34 C60,20 140,22 200,32 L200,50 L0,50 Z" fill="#ffffff" opacity="0.65" />
      </svg>
      <div className="absolute inset-x-0 bottom-[6%] flex items-end justify-center">
        <Pic
          src={group.mascot === "ewe" ? img.ewe : img.ram}
          size={big ? 112 : 66}
          className={`anim-bob ${big ? "max-h-[78%]" : ""} ${group.age % 2 ? "delay-2" : ""}`}
          flip={group.age % 2 === 0}
        />
      </div>
      <Pic
        src={group.prop}
        size={big ? 46 : 30}
        className={`anim-sway absolute ${group.age % 2 === 0 ? "bottom-[8%] left-[16%]" : "right-[16%] bottom-[8%]"}`}
      />
    </div>
  );
}
