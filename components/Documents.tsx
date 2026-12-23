"use client";

import { ExternalLink, FolderOpen } from "lucide-react";
import { documentsFolderUrl } from "@/data/documents";
import { Deco, Wave, img } from "./Decorations";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { btn } from "./ui/styles";

/** Документы: одна карточка-папка со ссылкой на облачное хранилище (data/documents.ts) */
export function Documents() {
  const { t } = useLang();
  return (
    <section
      id="documents"
      aria-labelledby="documents-title"
      className="section-screen relative isolate flex flex-col justify-center overflow-hidden bg-cream pt-6 pb-14 lg:pt-6 lg:pb-24"
    >
      <div aria-hidden="true" className="deco mask-cloud -top-16 -right-24 h-[240px] w-[360px] bg-sky-soft lg:h-[320px] lg:w-[500px]" />
      <div aria-hidden="true" className="deco shape-drop -bottom-20 -left-20 size-[240px] bg-mint lg:size-[320px]" />
      <div aria-hidden="true" className="deco mask-sun top-[30%] left-[4%] size-[64px] bg-sun/30 max-lg:hidden" />
      <Deco src={img.cloud} size={60} className="anim-drift top-[7%] left-[6%] opacity-90 max-lg:hidden" />
      <Deco src={img.blossom} size={26} className="anim-sway right-[6%] bottom-[48px]" />
      <Deco src={img.shamrock} size={24} className="anim-sway delay-2 bottom-[40px] left-[8%] max-lg:hidden" />
      <Deco src={img.butterfly} size={28} className="anim-flutter top-[12%] right-[10%] max-sm:hidden" />

      <div className="relative z-[1] mx-auto w-full max-w-[1100px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          id="documents-title"
          eyebrow={t.documents.eyebrow}
          icon={<FolderOpen className="size-3.5" aria-hidden="true" />}
          title={t.documents.title}
          subtitle={t.documents.subtitle}
          tone="sky"
          className="mb-4 lg:mb-7"
        />
        <FolderCard />
      </div>

      <Wave fill="#cdeefd" variant={1} flip />
    </section>
  );
}

/** Мобильные: иллюстрация сверху и кнопка на всю ширину. Десктоп: иллюстрация слева, текст справа. */
function FolderCard() {
  const { t } = useLang();
  return (
    <Reveal className="paper relative mx-auto mt-10 flex max-w-[400px] flex-col items-center gap-4 rounded-[0_40px_40px_40px] border-[3px] border-sky px-5 pt-5 pb-7 text-center lg:mt-12 lg:max-w-[920px] lg:flex-row lg:gap-10 lg:rounded-[0_64px_64px_64px] lg:px-12 lg:py-9 lg:text-left">
      {/* «Корешок» папки — карточка выглядит как папка с документами */}
      <span aria-hidden="true" className="absolute -top-[21px] -left-[3px] h-[24px] w-[42%] max-w-[240px] rounded-t-[18px] border-[3px] border-b-0 border-sky bg-white" />
      <span aria-hidden="true" className="absolute top-0 left-0 h-[3px] w-[calc(42%-6px)] max-w-[234px] bg-white" />
      <Deco src={img.glowingStar} size={28} className="anim-twinkle -top-3 right-[9%]" />

      <div aria-hidden="true" className="relative h-[160px] w-[240px] shrink-0 lg:h-[230px] lg:w-[330px]">
        <div className="mask-cloud absolute inset-[4%_2%_0_2%] bg-gradient-to-br from-sky-soft to-[#bfe6fb]" />
        <Deco src="/images/documents/folder-open.webp" size={0} className="anim-bob bottom-[10%] left-[18%] !size-[56%]" />
        <Deco src="/images/groups/books.webp" size={0} className="anim-bob delay-2 right-[4%] bottom-[4%] !size-[36%]" />
        <Deco src="/images/documents/page.webp" size={0} className="anim-sway delay-1 top-[0%] right-[18%] !size-[26%]" />
        <Deco src={img.tulip} size={0} className="anim-sway bottom-[0%] left-[0%] !size-[22%]" />
        <Deco src={img.butterfly} size={0} className="anim-flutter top-[2%] left-[6%] !size-[18%]" />
      </div>

      <div className="w-full min-w-0 lg:flex-1">
        <h3 className="font-display text-[22px] leading-tight font-bold text-balance text-ink lg:text-[30px]">{t.documents.cardTitle}</h3>
        <p className="mt-2 text-[15px] leading-relaxed font-medium text-ink-soft lg:mt-3 lg:text-[17px]">{t.documents.cardText}</p>
        <a
          href={documentsFolderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn.primary} mt-5 h-[52px] w-full px-5 text-[16px] lg:mt-6 lg:w-auto lg:px-8 lg:text-[17px]`}
        >
          <FolderOpen className="size-5" aria-hidden="true" />
          {t.documents.view}
          <ExternalLink className="size-4 opacity-70" aria-hidden="true" />
          <span className="sr-only">({t.documents.newTab})</span>
        </a>
      </div>
    </Reveal>
  );
}
