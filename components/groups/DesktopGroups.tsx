"use client";

import { groups } from "@/data/kindergarten";
import { useLang } from "../LanguageProvider";
import { Reveal } from "../ui/Reveal";
import { ACCENTS } from "./accents";
import { GroupArt } from "./GroupArt";

/** Десктоп: четыре компактные карточки в один ряд, у каждой своя форма и палитра */
export function DesktopGroups() {
  const { lang } = useLang();
  return (
    <ul className="hidden grid-cols-4 gap-5 lg:grid xl:gap-6">
      {groups.map((g, i) => {
        const a = ACCENTS[g.accent];
        return (
          <Reveal as="li" key={g.age} delay={i * 90} className={i % 2 ? "lg:translate-y-3" : ""}>
            <article
              className={`group relative flex h-full flex-col p-2.5 ring-[3px] ${a.shape} ${a.card} ${a.ring} ${a.shadow} transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-[-0.8deg]`}
            >
              <GroupArt group={g} size="lg" />
              <span
                className={`absolute top-[calc(clamp(118px,18svh,168px)-14px)] left-1/2 grid size-[52px] -translate-x-1/2 place-items-center rounded-full font-display font-bold ring-4 ring-white shadow-[0_6px_14px_-6px_rgba(41,73,54,0.5)] ${a.badge}`}
              >
                <span className="flex flex-col items-center leading-none">
                  <span className="text-[24px]">{g.age}</span>
                  <span className="text-[10.5px]">{g.ageLabel[lang]}</span>
                </span>
              </span>
              <div className="px-2 pt-10 pb-3 text-center">
                <h3 className={`font-display text-[20px] font-bold ${a.text}`}>{g.name[lang]}</h3>
                <p className="mt-1.5 text-[14px] leading-snug font-medium text-ink-soft xl:text-[15px]">{g.description[lang]}</p>
              </div>
            </article>
          </Reveal>
        );
      })}
    </ul>
  );
}
