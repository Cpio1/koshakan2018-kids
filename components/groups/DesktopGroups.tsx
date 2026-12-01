"use client";

import { groups } from "@/data/kindergarten";
import { useLang } from "../LanguageProvider";
import { Reveal } from "../ui/Reveal";
import { ACCENTS } from "./accents";
import { GroupArt } from "./GroupArt";

/** Десктоп: четыре компактные карточки в один ряд */
export function DesktopGroups() {
  const { lang } = useLang();
  return (
    <ul className="hidden grid-cols-4 gap-5 lg:grid xl:gap-6">
      {groups.map((g, i) => {
        const a = ACCENTS[g.accent];
        return (
          <Reveal as="li" key={g.age} delay={i * 90}>
            <article
              className={`group relative flex h-full flex-col rounded-[30px] p-2.5 ring-2 ${a.card} ${a.ring} ${a.shadow} transition-transform duration-300 hover:-translate-y-1.5`}
            >
              <GroupArt group={g} size="lg" />
              <span
                className={`absolute top-[calc(clamp(120px,19svh,170px)-8px)] left-1/2 flex -translate-x-1/2 items-baseline gap-1 rounded-full px-4 py-1 font-display font-bold ring-4 ring-white ${a.badge}`}
              >
                <span className="text-[26px] leading-none">{g.age}</span>
                <span className="text-[13px]">{g.ageLabel[lang]}</span>
              </span>
              <div className="px-2.5 pt-7 pb-3 text-center">
                <h3 className={`font-display text-[19px] font-bold ${a.text}`}>{g.name[lang]}</h3>
                <p className="mt-1.5 text-[14px] leading-snug font-medium text-ink-soft xl:text-[15px]">{g.description[lang]}</p>
              </div>
            </article>
          </Reveal>
        );
      })}
    </ul>
  );
}
