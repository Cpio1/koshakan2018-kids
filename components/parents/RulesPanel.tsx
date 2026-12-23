"use client";

import { AlarmClock, DoorOpen, HeartPulse, MessagesSquare, Moon, Shirt, type LucideIcon } from "lucide-react";
import { Deco, img } from "../Decorations";
import { useLang } from "../LanguageProvider";

const RULES: { icon: LucideIcon; look: string; num: string }[] = [
  { icon: AlarmClock, look: "mask-sun bg-sun", num: "text-sun-deep" },
  { icon: Moon, look: "shape-pebble bg-sky", num: "text-sky-deep" },
  { icon: Shirt, look: "mask-flower bg-orange", num: "text-orange-deep" },
  { icon: HeartPulse, look: "shape-egg bg-pink", num: "text-pink-deep" },
  { icon: MessagesSquare, look: "shape-drop bg-grass", num: "text-grass-deep" },
  { icon: DoorOpen, look: "shape-pebble-2 bg-sun", num: "text-sun-deep" },
];

/**
 * Шесть правил на тропинке дня. Десктоп: волнистая дорожка, шаги то выше, то ниже.
 * Мобильные: вертикальная дорожка с шагами друг под другом.
 */
export function RulesPanel() {
  const r = useLang().t.parents.rules;
  return (
    <div className="flex h-full flex-col justify-center">
      <p className="text-hand mx-auto mb-4 max-w-[640px] text-center text-[1.15rem] leading-snug text-grass-deep lg:mb-6 lg:text-[1.4rem]">{r.lead}</p>
      <div className="relative">
        {/* Период волны = 2 колонки, гребни и впадины совпадают с центрами иконок */}
        <svg aria-hidden="true" className="deco top-0 left-0 h-[132px] w-full max-xl:hidden" viewBox="0 0 1200 132" preserveAspectRatio="none">
          <path
            d="M0,66 C30,46 60,42 100,42 C190,42 210,90 300,90 C390,90 410,42 500,42 C590,42 610,90 700,90 C790,90 810,42 900,42 C990,42 1010,90 1100,90 C1140,90 1170,86 1200,66"
            fill="none"
            stroke="#c4eb9c"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M0,66 C30,46 60,42 100,42 C190,42 210,90 300,90 C390,90 410,42 500,42 C590,42 610,90 700,90 C790,90 810,42 900,42 C990,42 1010,90 1100,90 C1140,90 1170,86 1200,66"
            fill="none"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="3 14"
          />
        </svg>
        <Deco src={img.bee} size={26} className="anim-flutter top-[4px] left-[24%] max-xl:hidden" />
        <Deco src={img.ladybug} size={22} className="anim-hop top-[10px] left-[57.5%] max-xl:hidden" />
        <ol className="relative grid gap-y-5 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3 lg:gap-y-8 xl:grid-cols-6 xl:gap-0">
          {r.items.map((item, i) => {
            const { icon: Icon, look, num } = RULES[i];
            return (
              <li
                key={i}
                className={`group relative flex items-start gap-3.5 xl:flex-col xl:items-center xl:gap-3 xl:px-2.5 xl:text-center ${i % 2 ? "xl:pt-12" : ""}`}
              >
                {i < r.items.length - 1 && (
                  <span aria-hidden="true" className="deco top-[60px] -bottom-[18px] left-[29px] border-l-4 border-dotted border-grass sm:hidden" />
                )}
                <span className="relative grid size-[62px] shrink-0 place-items-center transition-transform duration-200 group-hover:-translate-y-1 xl:size-[84px]">
                  <span aria-hidden="true" className={`absolute inset-0 ${look}`} />
                  <Icon className="relative size-7 text-ink xl:size-9" strokeWidth={1.9} aria-hidden="true" />
                  <span aria-hidden="true" className={`absolute -top-1 -left-1 grid size-6 place-items-center rounded-full bg-white font-display text-[14px] font-bold shadow-[0_3px_8px_-3px_rgba(41,73,54,0.5)] xl:size-7 xl:text-[16px] ${num}`}>
                    {i + 1}
                  </span>
                </span>
                <span className="min-w-0 pt-1 xl:pt-0">
                  <strong className="block font-display text-[16px] leading-tight font-bold text-balance text-ink lg:text-[17px]">{item.title}</strong>
                  <span className="mt-1 block text-[14.5px] leading-snug font-medium text-ink-soft lg:text-[15px]">{item.text}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
