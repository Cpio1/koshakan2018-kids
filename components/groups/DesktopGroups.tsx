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
          <Reveal as="li" key={g.age} delay={i * 90} className={i % 2 ? "lg:translate-y-4" : ""}>
            <article
              className={`group relative flex h-full flex-col p-2.5 ring-[3px] ${a.shape} ${a.card} ${a.ring} ${a.shadow} transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-[-0.8deg]`}
            >
              <GroupArt group={g} size="lg" />
              {/* Значок возраста — «солнышко» с белой окантовкой */}
              <span className="absolute top-[calc(clamp(118px,18svh,168px)-18px)] left-1/2 grid size-[62px] -translate-x-1/2 place-items-center drop-shadow-[0_6px_8px_rgba(41,73,54,0.25)]">
                <span aria-hidden="true" className="mask-sun absolute inset-0 bg-white" />
                <span className={`mask-sun absolute inset-[5px] ${a.badge}`} />
                <span className="relative flex flex-col items-center font-display leading-none font-bold text-ink">
                  <span className="text-[22px]">{g.age}</span>
                  <span className="text-[10px]">{g.ageLabel[lang]}</span>
                </span>
              </span>
              <div className="px-2 pt-11 pb-3 text-center">
                <h3 className={`font-display text-[20px] font-bold ${a.text}`}>
                  {g.name}{" "}
                  <span className="block text-[15px] leading-tight text-ink">{g.stage[lang]}</span>
                </h3>
                <p className="mt-1.5 text-[14px] leading-snug font-medium text-ink-soft xl:text-[15px]">{g.description[lang]}</p>
              </div>
            </article>
          </Reveal>
        );
      })}
    </ul>
  );
}
