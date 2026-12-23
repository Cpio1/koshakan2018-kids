"use client";

import { useState } from "react";
import { HandHeart, House, ListChecks, Sprout, type LucideIcon } from "lucide-react";
import { Deco, Wave, img } from "./Decorations";
import { useLang } from "./LanguageProvider";
import { AdaptationPanel } from "./parents/AdaptationPanel";
import { HomePanel } from "./parents/HomePanel";
import { RulesPanel } from "./parents/RulesPanel";
import { onTabKeyDown } from "./parents/tabs";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

/** Цвет и форма «камешка» под активной вкладкой, иконка категории */
const TABS: { key: "adaptation" | "home" | "rules"; icon: LucideIcon; pebble: { fill: string; shape: string }; tint: string }[] = [
  { key: "adaptation", icon: Sprout, pebble: { fill: "bg-sun shadow-[0_5px_0_#d9b31e]", shape: "rounded-[40px_26px_44px_24px/34px_40px_28px_42px]" }, tint: "bg-sun-soft text-sun-deep" },
  { key: "home", icon: House, pebble: { fill: "bg-orange shadow-[0_5px_0_#e88d4d]", shape: "rounded-[26px_44px_26px_42px/40px_28px_42px_30px]" }, tint: "bg-orange-soft text-orange-deep" },
  { key: "rules", icon: ListChecks, pebble: { fill: "bg-grass shadow-[0_5px_0_#86c95a]", shape: "rounded-[44px_24px_38px_30px/28px_42px_32px_40px]" }, tint: "bg-mint text-grass-deep" },
];

/** Ата-аналарға / Родителям: три вкладки с рекомендациями (общие советы, не внутренние правила сада) */
export function ParentsSection() {
  const { t } = useLang();
  const p = t.parents;
  const [active, setActive] = useState(0);
  const panels = [<AdaptationPanel key="a" />, <HomePanel key="h" />, <RulesPanel key="r" />];

  return (
    <section
      id="parents"
      aria-labelledby="parents-title"
      className="section-screen relative isolate flex flex-col justify-center overflow-clip bg-gradient-to-b from-sky-soft via-[#f3fafb] to-cream pt-6 pb-14 lg:pt-6 lg:pb-20 short:pt-4 short:pb-14"
    >
      {/* Фон: облака, лепестки и цветы по краям */}
      <div aria-hidden="true" className="deco mask-cloud -top-14 -left-24 h-[200px] w-[320px] bg-white/70 lg:h-[270px] lg:w-[440px]" />
      <div aria-hidden="true" className="deco shape-pebble -right-24 top-[34%] size-[230px] bg-pink/15 max-lg:hidden" />
      <div aria-hidden="true" className="deco shape-leaf -bottom-10 -left-12 size-[190px] bg-grass/25" />
      <Deco src={img.cloud} size={58} className="anim-drift top-[5%] right-[7%] max-lg:hidden" />
      <Deco src={img.butterfly} size={28} className="anim-flutter top-[4%] right-[5%] lg:top-[8%] lg:right-[18%]" />
      <Deco src={img.kite} size={40} className="anim-float top-[7%] left-[15%] max-lg:hidden" />
      <Deco src={img.seedling} size={30} className="anim-sway bottom-[40px] left-[2.5%] max-lg:hidden" />
      <Deco src={img.whiteFlower} size={28} className="anim-sway delay-2 right-[2.5%] bottom-[46px] max-lg:hidden" />

      <div className="relative z-[1] mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          id="parents-title"
          eyebrow={p.eyebrow}
          icon={<HandHeart className="size-3.5" aria-hidden="true" />}
          title={p.title}
          subtitle={p.subtitle}
          tone="sky"
          className="mb-4 lg:mb-5 short:mb-3"
        />

        <Reveal>
          {/* Переключатель: цветной «камешек» перекатывается под выбранную категорию */}
          <div
            role="tablist"
            aria-label={p.tabsLabel}
            className="relative mx-auto grid max-w-[1000px] grid-cols-3"
          >
            {TABS.map(({ key, pebble }, i) => (
              <span key={key} aria-hidden="true" className="deco inset-y-0 w-1/3 px-1 lg:px-2" style={{ left: `${(i * 100) / 3}%` }}>
                <span className={`block h-full bg-white/80 ring-2 ring-white ${pebble.shape}`} />
              </span>
            ))}
            <span
              aria-hidden="true"
              className="deco inset-y-0 left-0 w-1/3 px-1 transition-transform duration-300 ease-out lg:px-2"
              style={{ transform: `translateX(${active * 100}%)` }}
            >
              <span className={`block h-full transition-[border-radius,background-color,box-shadow] duration-300 ${TABS[active].pebble.fill} ${TABS[active].pebble.shape}`} />
            </span>
            {TABS.map(({ key, icon: Icon, tint }, i) => {
              const on = i === active;
              return (
                <div key={key} role="presentation" className="relative px-1 lg:px-2">
                  <button
                    type="button"
                    role="tab"
                    id={`parents-tab-${key}`}
                    aria-selected={on}
                    aria-controls={`parents-panel-${key}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => onTabKeyDown(e, i, setActive)}
                    className={`group flex h-full min-h-[72px] w-full cursor-pointer flex-col items-center justify-center gap-1 px-1 py-2 text-center font-display text-[13px] leading-tight font-bold transition-colors duration-200 sm:text-[15px] lg:min-h-[60px] lg:flex-row lg:gap-3 lg:px-4 lg:text-left lg:text-[17px] ${
                      on ? "text-ink" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    <span
                      className={`shape-pebble grid size-8 shrink-0 place-items-center transition-[transform,background-color] duration-200 lg:size-10 ${
                        on ? "-rotate-6 bg-white text-ink" : `${tint} ring-2 ring-white group-hover:rotate-6`
                      }`}
                    >
                      <Icon className="size-[18px] lg:size-5" aria-hidden="true" />
                    </span>
                    <span className="lg:hidden">{p[key].tab}</span>
                    <span className="max-lg:hidden">{p[key].title}</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* На десктопе панели лежат в одной ячейке: высота раздела не прыгает при переключении */}
          <div className="mt-5 lg:mt-7 lg:grid short:mt-5">
            {TABS.map(({ key }, i) => (
              <div
                key={key}
                role="tabpanel"
                id={`parents-panel-${key}`}
                aria-labelledby={`parents-tab-${key}`}
                className={`min-w-0 lg:[grid-area:1/1] ${i === active ? "panel-in" : "max-lg:hidden lg:invisible"}`}
              >
                <h3 className="mb-3 text-center font-display text-[20px] leading-tight font-bold text-balance text-ink lg:sr-only">{p[key].title}</h3>
                {panels[i]}
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <Wave fill="#e8f7d8" variant={3} flip />
    </section>
  );
}
