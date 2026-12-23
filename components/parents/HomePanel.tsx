"use client";

import { Cookie, Gem, Info, Pill, Puzzle, Scissors, Smartphone, type LucideIcon } from "lucide-react";
import { Deco, Pic, img } from "../Decorations";
import { useLang } from "../LanguageProvider";

const ITEMS: { icon: LucideIcon; look: string }[] = [
  { icon: Gem, look: "shape-pebble bg-sky" },
  { icon: Puzzle, look: "mask-flower bg-sun" },
  { icon: Scissors, look: "shape-leaf bg-pink" },
  { icon: Pill, look: "shape-drop bg-grass" },
  { icon: Smartphone, look: "shape-egg bg-orange" },
  { icon: Cookie, look: "mask-sun bg-sun" },
];

/** Памятка «Что лучше оставить дома»: домик с игрушками и список без карточек */
export function HomePanel() {
  const h = useLang().t.parents.home;
  return (
    <div className="grid items-center gap-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-10">
      <div className="text-center">
        <ToyHouse />
        <p className="text-hand mx-auto mt-3 max-w-[360px] text-[1.15rem] leading-snug text-orange-deep lg:text-[1.3rem]">{h.lead}</p>
      </div>
      <div>
        <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:gap-y-7 short:gap-y-5">
          {h.items.map((item, i) => {
            const { icon: Icon, look } = ITEMS[i];
            return (
              <li key={i} className="group flex items-start gap-3.5">
                <span className={`grid size-[52px] shrink-0 place-items-center text-ink transition-transform duration-200 group-hover:-rotate-6 lg:size-[62px] ${look}`}>
                  <Icon className="size-6 lg:size-7" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span className="min-w-0 pt-0.5">
                  <strong className="block font-display text-[16px] leading-tight font-bold text-ink lg:text-[18px]">{item.title}</strong>
                  <span className="mt-1 block text-[14.5px] leading-snug font-medium text-ink-soft lg:text-[15.5px]">{item.text}</span>
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 flex items-start gap-2.5 rounded-[26px_12px_26px_12px] bg-orange-soft px-4 py-3 text-[13.5px] leading-snug font-semibold text-ink lg:mt-7 lg:text-[14.5px]">
          <Info className="mt-px size-[18px] shrink-0 text-orange-deep" aria-hidden="true" />
          {h.note}
        </p>
      </div>
    </div>
  );
}

function ToyHouse() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-[7/5] w-[210px] lg:w-full lg:max-w-[350px]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 350 250">
        <path d="M6,232 C70,206 130,212 180,218 C240,226 300,210 344,230 C330,252 20,254 6,232 Z" fill="#a6dd72" />
        <path d="M236,42 q0,-8 8,-8 h16 q8,0 8,8 v46 h-32 Z" fill="#f49aaf" />
        <path d="M68,112 C66,100 74,96 86,96 L264,96 C276,96 284,100 282,112 L276,216 C275,226 268,228 260,228 L90,228 C82,228 75,226 74,216 Z" fill="#fffdf6" />
        <path d="M40,116 C30,112 32,100 42,92 L160,18 C170,11 180,11 190,18 L308,92 C318,100 320,112 310,116 C290,124 280,108 262,114 C244,122 234,108 218,114 C202,122 192,108 175,114 C158,122 148,108 132,114 C116,122 106,108 88,114 C70,122 58,124 40,116 Z" fill="#ffaf75" />
        <path d="M150,68 a25,25 0 0 1 50,0 v8 h-50 Z" fill="#fff6cf" stroke="#fff" strokeWidth="5" />
        <path d="M94,214 v-36 a81,46 0 0 1 162,0 v36 Z" fill="#e3f4fd" stroke="#83ccf4" strokeWidth="5" strokeLinejoin="round" />
      </svg>
      <span className="deco bottom-[14%] left-[29%] block size-[25%]">
        <Pic src="/images/groups/teddy.webp" size={0} className="!h-full !w-full" />
      </span>
      <Deco src="/images/groups/toy-car.webp" size={0} className="bottom-[13%] left-[51%] !h-[22%] !w-[20%]" />
      <Deco src={img.tulip} size={0} className="anim-sway bottom-[6%] left-[6%] !h-[24%] !w-[15%]" />
      <Deco src={img.hibiscus} size={0} className="anim-sway delay-2 right-[7%] bottom-[5%] !h-[18%] !w-[12%]" />
    </div>
  );
}
