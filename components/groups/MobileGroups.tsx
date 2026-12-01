"use client";

import { groups } from "@/data/kindergarten";
import { useLang } from "../LanguageProvider";
import { ACCENTS } from "./accents";
import { GroupArt } from "./GroupArt";

/** Мобильная версия: компактная сетка 2×2 без горизонтальной прокрутки */
export function MobileGroups() {
  const { lang } = useLang();
  return (
    <ul className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:hidden">
      {groups.map((g) => {
        const a = ACCENTS[g.accent];
        return (
          <li key={g.age} className="min-w-0">
            <article className={`relative flex h-full flex-col rounded-[24px] p-1.5 ring-2 ${a.card} ${a.ring} ${a.shadow}`}>
              <GroupArt group={g} size="sm" />
              <span
                className={`absolute top-[72px] left-1/2 flex -translate-x-1/2 items-baseline gap-0.5 rounded-full px-2.5 py-0.5 font-display font-bold ring-[3px] ring-white ${a.badge}`}
              >
                <span className="text-[17px] leading-none">{g.age}</span>
                <span className="text-[10.5px]">{g.ageLabel[lang]}</span>
              </span>
              <div className="px-1 pt-5 pb-1.5 text-center">
                <h3 className={`font-display text-[14.5px] leading-tight font-bold ${a.text}`}>{g.name[lang]}</h3>
                <p className="mt-1 text-[12px] leading-snug font-medium text-ink-soft sm:text-[13.5px]">{g.description[lang]}</p>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
