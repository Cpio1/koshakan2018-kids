"use client";

import { ExternalLink, FileText, FolderOpen, Phone } from "lucide-react";
import { documents, type DocumentType } from "@/data/documents";
import { kindergarten } from "@/data/kindergarten";
import { asset } from "@/lib/asset";
import { Deco, Pic, Wave, img } from "./Decorations";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { InstagramIcon } from "./ui/BrandIcons";
import { btn } from "./ui/styles";

const TYPE_TONE: Record<DocumentType, string> = {
  gdrive: "bg-sky-soft text-sky-deep ring-sky",
  mailru: "bg-orange-soft text-orange-deep ring-orange",
  pdf: "bg-[#ffe4ec] text-[#b3284f] ring-pink",
  link: "bg-mint text-grass-deep ring-grass",
};

/** Документы: карточки из data/documents.ts; пока ссылок нет — информационный блок с контактами */
export function Documents() {
  const { t } = useLang();
  return (
    <section
      id="documents"
      aria-labelledby="documents-title"
      className="section-screen relative isolate flex flex-col justify-center overflow-hidden bg-gradient-to-b from-[#f1f9fe] via-white to-[#eaf6fd] pt-6 pb-16 lg:pt-6 lg:pb-24"
    >
      <Deco src={img.cloud} size={64} className="anim-drift top-[6%] left-[6%] opacity-80 max-lg:hidden" />
      <Deco src={img.blossom} size={26} className="anim-sway right-[6%] bottom-[48px]" />
      <Deco src={img.clover} size={24} className="anim-sway delay-2 bottom-[40px] left-[8%] max-lg:hidden" />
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
        {documents.length ? <DocumentList /> : <DocumentsEmpty />}
      </div>

      <Wave fill="#d8f0fb" variant={1} flip />
    </section>
  );
}

function DocumentList() {
  const { t, lang } = useLang();
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {documents.map((d, i) => (
        <Reveal as="li" key={d.id} delay={i * 60}>
          <a
            href={d.type === "pdf" ? asset(d.url) : d.url}
            target="_blank"
            rel="noopener noreferrer"
            className="paper group flex h-full items-center gap-3 rounded-[24px] p-3 ring-2 ring-sky/40 transition-transform duration-300 hover:-translate-y-1 lg:p-4"
          >
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-sun-soft lg:size-16">
              <Pic src={i % 2 ? "/images/documents/folder-open.webp" : "/images/documents/folder.webp"} size={40} className="transition-transform group-hover:scale-110 lg:!size-12" />
            </span>
            <span className="min-w-0 flex-1">
              <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-extrabold ring-1 ${TYPE_TONE[d.type]}`}>
                {t.documents.types[d.type]}
              </span>
              <span className="mt-1 block font-display text-[15px] leading-snug font-bold text-ink lg:text-[16px]">{d.title[lang]}</span>
              {d.description && <span className="mt-0.5 block text-[13px] leading-snug text-ink-soft">{d.description[lang]}</span>}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-sky-deep px-3 py-1.5 text-[13px] font-bold text-white">
              {t.documents.open}
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </span>
          </a>
        </Reveal>
      ))}
    </ul>
  );
}

function DocumentsEmpty() {
  const { t } = useLang();
  return (
    <Reveal className="paper relative mx-auto flex max-w-[860px] flex-col items-center gap-4 overflow-hidden rounded-[30px] p-5 text-center ring-2 ring-sky/40 sm:flex-row sm:text-left lg:gap-8 lg:rounded-[40px] lg:p-8">
      {/* Барашек с книгой и папками */}
      <div aria-hidden="true" className="relative h-[120px] w-[170px] shrink-0 lg:h-[180px] lg:w-[230px]">
        <svg className="deco inset-x-0 bottom-0 h-[30%] w-full" viewBox="0 0 200 50" preserveAspectRatio="none">
          <ellipse cx="100" cy="36" rx="98" ry="14" fill="#ddf5c8" />
        </svg>
        <Deco src={img.ram} size={0} className="anim-bob bottom-[10%] left-[4%] !size-[96px] lg:!size-[140px]" />
        <Deco src="/images/groups/open-book.webp" size={0} className="anim-sway right-[4%] bottom-[8%] !size-[52px] lg:!size-[74px]" />
        <Deco src="/images/documents/folder.webp" size={0} className="anim-bob delay-2 top-[2%] right-[14%] !size-[38px] lg:!size-[54px]" />
        <Deco src="/images/documents/page.webp" size={0} className="anim-sway delay-1 top-[0%] left-[30%] !size-[28px] lg:!size-[40px]" />
      </div>
      <div className="min-w-0">
        <h3 className="flex items-center justify-center gap-2 font-display text-[18px] font-bold text-ink sm:justify-start lg:text-[22px]">
          <FileText className="size-5 shrink-0 text-sky-deep" aria-hidden="true" />
          {t.documents.emptyTitle}
        </h3>
        <p className="mt-2 text-[14.5px] leading-relaxed font-medium text-ink-soft lg:text-[16px]">{t.documents.emptyText}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2.5 sm:justify-start">
          <a href={kindergarten.phone.tel} className={`${btn.primary} ${btn.size.sm}`}>
            <Phone className="size-4" aria-hidden="true" />
            {kindergarten.phone.display}
          </a>
          <a href={kindergarten.instagram.url} target="_blank" rel="noopener noreferrer" className={`${btn.instagram} ${btn.size.sm}`}>
            <InstagramIcon className="size-4" />
            Instagram
          </a>
        </div>
      </div>
    </Reveal>
  );
}
