"use client";

import { useState } from "react";
import { Backpack, Check, ChevronDown, Footprints, Hand, Heart, Info, ShieldAlert, Sun, type LucideIcon } from "lucide-react";
import { Deco, Pic, img } from "../Decorations";
import { useLang } from "../LanguageProvider";
import { onTabKeyDown } from "./tabs";

/** Три темпа привыкания — три цветка разной высоты */
const PACES = [
  { flower: img.blossom, shape: "shape-pebble", on: "bg-pink", soft: "bg-pink-soft", border: "border-pink", stroke: "#f49aaf", check: "bg-pink-soft text-pink-deep" },
  { flower: img.tulip, shape: "shape-egg", on: "bg-sun", soft: "bg-sun-soft", border: "border-sun", stroke: "#f9d849", check: "bg-sun-soft text-sun-deep" },
  { flower: img.sunflower, shape: "shape-pebble-2", on: "bg-grass", soft: "bg-mint", border: "border-grass", stroke: "#a6dd72", check: "bg-mint text-grass-deep" },
];

const TOPICS: { icon: LucideIcon; look: string }[] = [
  { icon: Backpack, look: "shape-pebble bg-sky-soft text-sky-deep" },
  { icon: Footprints, look: "shape-drop bg-mint text-grass-deep" },
  { icon: Hand, look: "mask-flower bg-sun text-ink" },
  { icon: Heart, look: "shape-egg bg-pink-soft text-pink-deep" },
  { icon: ShieldAlert, look: "shape-leaf bg-orange-soft text-orange-deep" },
  { icon: Sun, look: "mask-sun bg-sun text-ink" },
];

export function AdaptationPanel() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start lg:gap-10">
      <PacePicker />
      <Topics />
    </div>
  );
}

/** Интерактивные варианты адаптации: цветок → облачко с описанием и советами */
function PacePicker() {
  const a = useLang().t.parents.adaptation;
  const [pace, setPace] = useState(1);
  return (
    <div>
      <h4 id="parents-pace-title" className="text-hand text-center text-[1.25rem] leading-tight text-pink-deep lg:text-[1.4rem]">
        {a.paceTitle}
      </h4>
      <div role="tablist" aria-labelledby="parents-pace-title" className="mt-2 grid grid-cols-3 items-end gap-2">
        {a.paces.map((item, i) => {
          const s = PACES[i];
          const on = i === pace;
          return (
            <button
              key={i}
              type="button"
              role="tab"
              id={`parents-pace-tab-${i}`}
              aria-selected={on}
              aria-controls={`parents-pace-${i}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setPace(i)}
              onKeyDown={(e) => onTabKeyDown(e, i, setPace)}
              className="group flex cursor-pointer flex-col items-center gap-1.5 pb-3"
            >
              <span
                className={`grid size-[64px] place-items-center transition-[transform,background-color,box-shadow] duration-200 lg:size-[70px] short:size-[58px] ${s.shape} ${
                  on ? `${s.on} -translate-y-0.5 scale-105 shadow-[0_8px_16px_-8px_rgba(41,73,54,0.5)] ring-4 ring-white` : `${s.soft} ring-2 ring-white group-hover:-translate-y-1`
                }`}
              >
                <Pic src={s.flower} size={40} className={`transition-transform duration-200 ${on ? "scale-110" : "opacity-85 group-hover:scale-105"}`} />
              </span>
              <span className={`font-display text-[14.5px] leading-tight font-bold lg:text-[16px] ${on ? "text-ink" : "text-ink-soft"}`}>{item.name}</span>
            </button>
          );
        })}
      </div>

      {/* Описания лежат в одной ячейке, поэтому высота облачка постоянна */}
      <div className="grid">
        {a.paces.map((item, i) => {
          const s = PACES[i];
          const on = i === pace;
          return (
            <div
              key={i}
              role="tabpanel"
              id={`parents-pace-${i}`}
              aria-labelledby={`parents-pace-tab-${i}`}
              className={`relative border-[3px] bg-white px-4 py-3.5 [grid-area:1/1] lg:px-6 lg:py-4 short:py-3 ${s.border} rounded-[34px_46px_30px_50px/40px_32px_46px_34px] ${on ? "panel-in" : "invisible"}`}
            >
              <svg aria-hidden="true" className="deco -top-[17px] h-[18px] w-[34px] -translate-x-1/2" style={{ left: `${(i * 2 + 1) * 16.666}%` }} viewBox="0 0 34 18">
                <path d="M2,18 Q14,14 17,2 Q20,14 32,18 Z" fill="#fff" />
                <path d="M1,16.5 Q14,13 17,2 Q20,13 33,16.5" fill="none" stroke={s.stroke} strokeWidth="3" strokeLinejoin="round" />
              </svg>
              <p className="text-[14.5px] leading-snug font-semibold text-ink lg:text-[15.5px] short:text-[14.5px]">{item.text}</p>
              <ul className="mt-2.5 grid gap-1.5 short:mt-2 short:gap-1">
                {item.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2 text-[14px] leading-snug font-medium text-ink-soft lg:text-[15px] short:text-[14px]">
                    <span className={`shape-drop mt-px grid size-5 shrink-0 place-items-center ${s.check}`}>
                      <Check className="size-3" strokeWidth={3.5} aria-hidden="true" />
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <p className="mt-2.5 flex items-start gap-2 px-2 text-[13px] leading-snug font-semibold text-ink-soft">
        <Info className="mt-px size-4 shrink-0 text-sky-deep" aria-hidden="true" />
        {a.paceNote}
      </p>
    </div>
  );
}

/** Раскрывающиеся советы на одном «листе»: открыт один пункт */
function Topics() {
  const a = useLang().t.parents.adaptation;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="relative rounded-[52px_20px_52px_20px] border-[3px] border-sky bg-white/90 px-3 pt-4 pb-3 shadow-[0_18px_40px_-26px_rgba(26,108,156,0.6)] lg:rounded-[68px_24px_68px_24px] lg:px-6 lg:pt-5 lg:pb-4 short:pt-3.5 short:pb-3">
      <Deco src={img.ladybug} size={24} className="anim-hop -top-[19px] right-[14%]" />
      <h4 className="text-hand pl-8 text-[1.25rem] leading-tight text-sky-deep lg:pl-9 lg:text-[1.4rem]">{a.topicsTitle}</h4>
      <ul className="mt-1 divide-y-2 divide-dashed divide-sky-soft">
        {a.topics.map((topic, i) => {
          const { icon: Icon, look } = TOPICS[i];
          const on = open === i;
          return (
            <li key={i}>
              <h5>
                <button
                  type="button"
                  id={`parents-topic-btn-${i}`}
                  aria-expanded={on}
                  aria-controls={`parents-topic-${i}`}
                  onClick={() => setOpen(on ? null : i)}
                  className="group flex min-h-[48px] w-full cursor-pointer items-center gap-3 py-1 text-left short:min-h-[44px]"
                >
                  <span className={`grid size-9 shrink-0 place-items-center transition-transform duration-200 group-hover:rotate-6 ${look}`}>
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1 font-display text-[15.5px] leading-tight font-bold text-ink lg:text-[17px]">{topic.title}</span>
                  <ChevronDown className={`mr-1 size-5 shrink-0 text-sky-deep transition-transform duration-200 ${on ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
              </h5>
              <div
                id={`parents-topic-${i}`}
                role="region"
                aria-labelledby={`parents-topic-btn-${i}`}
                className={`grid transition-[grid-template-rows,visibility] duration-[250ms] ease-out ${on ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
              >
                <ul className="min-h-0 overflow-hidden pl-12">
                  {topic.points.map((point) => (
                    <li
                      key={point}
                      className="relative pb-1.5 pl-4 text-[14.5px] leading-snug font-medium text-ink-soft before:absolute before:top-[7px] before:left-0 before:size-2 before:rounded-[50%_50%_50%_8%] before:bg-orange last:pb-3 lg:text-[15px]"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
