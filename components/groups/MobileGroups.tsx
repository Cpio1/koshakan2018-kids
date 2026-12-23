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
            <article className={`relative flex h-full flex-col p-1.5 ring-2 ${a.mshape} ${a.card} ${a.ring} ${a.shadow}`}>
              <GroupArt group={g} size="sm" />
              <span className="absolute top-[66px] left-1/2 grid size-[44px] -translate-x-1/2 place-items-center">
                <span aria-hidden="true" className="mask-sun absolute inset-0 bg-white" />
                <span className={`mask-sun absolute inset-[4px] ${a.badge}`} />
                <span className="relative flex flex-col items-center font-display leading-none font-bold text-ink">
                  <span className="text-[16px]">{g.age}</span>
                  <span className="text-[8.5px]">{g.ageLabel[lang]}</span>
                </span>
              </span>
              <div className="px-1 pt-6 pb-1.5 text-center">
                <h3 className={`font-display text-[14.5px] leading-tight font-bold ${a.text}`}>
                  {g.name}{" "}
                  <span className="block text-[13px] leading-tight text-ink">{g.stage[lang]}</span>
                </h3>
                <p className="mt-1 text-[12px] leading-snug font-medium text-ink-soft sm:text-[13.5px]">{g.description[lang]}</p>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
