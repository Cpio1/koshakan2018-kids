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
        {documents.length ? <DocumentList /> : <DocumentsEmpty />}
      </div>

      <Wave fill="#cdeefd" variant={1} flip />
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
            className={`paper group flex h-full items-center gap-3 border-[3px] p-3 transition-transform duration-300 hover:-translate-y-1 lg:p-4 ${i % 2 ? "rounded-[16px_30px_16px_30px] border-grass" : "rounded-[30px_16px_30px_16px] border-sky"}`}
          >
            <span className="mask-flower grid size-14 shrink-0 place-items-center bg-sun-soft lg:size-16">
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
    <Reveal className="paper relative mx-auto mt-5 flex max-w-[860px] flex-col items-center gap-4 rounded-[12px_40px_40px_40px] p-5 text-center border-[3px] border-sky sm:flex-row sm:text-left lg:gap-8 lg:rounded-[48px_48px_48px_16px] lg:p-8">
      {/* «Корешок» папки — карточка выглядит как папка с документами */}
      <span aria-hidden="true" className="absolute -top-[21px] -left-[3px] h-[24px] w-[42%] max-w-[240px] rounded-t-[18px] border-[3px] border-b-0 border-sky bg-white" />
      <span aria-hidden="true" className="absolute top-0 left-0 h-[3px] w-[calc(42%-6px)] max-w-[234px] bg-white" />
      {/* Папки, книги и цветочки */}
      <div aria-hidden="true" className="relative h-[120px] w-[180px] shrink-0 lg:h-[170px] lg:w-[240px]">
        <div className="mask-cloud absolute inset-[4%_2%_0_2%] bg-gradient-to-br from-sky-soft to-[#bfe6fb]" />
        <Deco src="/images/documents/folder-open.webp" size={0} className="anim-bob bottom-[10%] left-[16%] !size-[54%]" />
        <Deco src="/images/groups/books.webp" size={0} className="anim-bob delay-2 right-[4%] bottom-[4%] !size-[36%]" />
        <Deco src="/images/documents/page.webp" size={0} className="anim-sway delay-1 top-[0%] right-[18%] !size-[26%]" />
        <Deco src={img.tulip} size={0} className="anim-sway bottom-[0%] left-[0%] !size-[22%]" />
        <Deco src={img.butterfly} size={0} className="anim-flutter top-[2%] left-[6%] !size-[18%]" />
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
