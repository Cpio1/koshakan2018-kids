"use client";

import { Building2, Clock, MapPin, Phone, Send, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { kindergarten, mapLinks } from "@/data/kindergarten";
import { Deco, img } from "./Decorations";
import { useLang } from "./LanguageProvider";
import { InstagramIcon, WhatsAppIcon } from "./ui/BrandIcons";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { btn } from "./ui/styles";

/** Контакты: информация + карта (поиск по адресу) и завершающая композиция с холмами */
export function Contacts() {
  const { t, lang } = useLang();
  const L = t.contacts.labels;

  const rows: { icon: LucideIcon | null; label: string; value: ReactNode; tone: string }[] = [
    { icon: Building2, label: L.name, value: kindergarten.name[lang], tone: "bg-mint text-grass-deep" },
    { icon: MapPin, label: L.address, value: kindergarten.address[lang], tone: "bg-orange-soft text-orange-deep" },
    {
      icon: Phone,
      label: L.phone,
      value: (
        <a href={kindergarten.phone.tel} className="underline decoration-sun decoration-2 underline-offset-4 hover:text-grass-deep">
          {kindergarten.phone.display}
        </a>
      ),
      tone: "bg-sun-soft text-sun-deep",
    },
    { icon: Clock, label: L.hours, value: kindergarten.hours, tone: "bg-sky-soft text-sky-deep" },
    {
      icon: null,
      label: L.instagram,
      value: (
        <a
          href={kindergarten.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all underline decoration-pink decoration-2 underline-offset-4 hover:text-grass-deep"
        >
          {kindergarten.instagram.handle}
        </a>
      ),
      tone: "bg-[#ffe4ec] text-[#b3284f]",
    },
  ];

  const actions = [
    { href: kindergarten.phone.tel, label: t.contacts.call, cls: btn.primary, icon: <Phone className="size-4" aria-hidden="true" />, external: false },
    { href: kindergarten.phone.whatsapp, label: t.contacts.whatsapp, cls: btn.whatsapp, icon: <WhatsAppIcon className="size-4" />, external: true },
    { href: kindergarten.instagram.url, label: t.contacts.instagram, cls: btn.instagram, icon: <InstagramIcon className="size-4" />, external: true },
    { href: mapLinks.view, label: t.contacts.map, cls: btn.sky, icon: <MapPin className="size-4" aria-hidden="true" />, external: true },
  ];

  return (
    <section
      id="contacts"
      aria-labelledby="contacts-title"
      className="section-screen relative isolate flex flex-col overflow-hidden bg-gradient-to-b from-[#d8f0fb] via-[#e8f7fd] to-[#f2fbea]"
    >
      <Deco src={img.cloud} size={78} className="anim-drift top-[3%] left-[4%] opacity-90 max-lg:hidden" />
      <Deco src={img.cloud} size={58} className="anim-drift-slow top-[6%] right-[5%] opacity-90 max-sm:hidden" />
      <Deco src={img.bird} size={28} className="anim-flutter top-[12%] right-[20%] max-lg:hidden" />

      <div className="relative z-[1] mx-auto flex w-full max-w-[1240px] flex-1 flex-col justify-center px-4 pt-6 pb-2 sm:px-6 lg:px-10 lg:pt-6">
        <SectionHeading
          id="contacts-title"
          eyebrow={t.contacts.eyebrow}
          icon={<Send className="size-3.5" aria-hidden="true" />}
          title={t.contacts.title}
          subtitle={t.contacts.subtitle}
          tone="orange"
          className="mb-4"
        />

        <div className="grid gap-4 lg:grid-cols-[1fr_1.05fr] lg:gap-8">
          <Reveal className="paper rounded-[28px] p-3.5 ring-2 ring-white sm:p-5 lg:rounded-[36px] lg:px-6 lg:py-5">
            <dl className="grid gap-2 sm:grid-cols-2 sm:gap-x-4 lg:gap-y-2.5">
              {rows.map(({ icon: Icon, label, value, tone }, i) => (
                <div key={label} className={`flex items-start gap-3 ${i < 2 || i === 4 ? "sm:col-span-2" : ""}`}>
                  <dt className="contents">
                    <span className={`grid size-9 shrink-0 place-items-center rounded-xl lg:size-10 ${tone}`}>
                      {Icon ? <Icon className="size-[18px]" aria-hidden="true" /> : <InstagramIcon className="size-[18px]" />}
                    </span>
                    <span className="sr-only">{label}</span>
                  </dt>
                  <dd className="min-w-0 pt-0.5">
                    <span aria-hidden="true" className="block text-[11.5px] font-extrabold tracking-wide text-ink-soft/80 uppercase">
                      {label}
                    </span>
                    <span className="block text-[14.5px] leading-snug font-bold text-ink lg:text-[16px]">{value}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 grid grid-cols-2 gap-2 lg:gap-3">
              {actions.map((a) => (
                <a
                  key={a.label}
                  href={a.href}
                  {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`${a.cls} h-11 gap-1.5 px-2 text-center text-[13px] leading-tight !whitespace-normal min-[380px]:text-[13.5px] lg:h-12 lg:gap-2 lg:text-[15px]`}
                >
                  {a.icon}
                  <span>{a.label}</span>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120} className="relative">
            <div className="relative h-[200px] overflow-hidden rounded-[28px] bg-mint ring-[6px] ring-white shadow-[0_20px_40px_-20px_rgba(31,116,160,0.5)] sm:h-[260px] lg:h-full lg:min-h-[300px] lg:rounded-[36px]">
              <iframe
                title={t.contacts.mapTitle}
                src={mapLinks.embed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
            <Deco src={img.ewe} size={74} className="anim-bob -bottom-4 -left-4 z-[2] max-sm:hidden" />
            <Deco src={img.sunflower} size={36} className="anim-sway -top-3 -right-2 z-[2]" />
          </Reveal>
        </div>
      </div>

      <FinalMeadow />
    </section>
  );
}

/** Завершающая сцена: холмы, цветы и дружелюбные барашки — переходит в footer */
function FinalMeadow() {
  return (
    <div aria-hidden="true" className="relative mt-2 h-[96px] shrink-0 sm:h-[120px] lg:h-[clamp(80px,12svh,130px)]">
      <svg className="deco inset-0 h-full w-full" viewBox="0 0 1440 150" preserveAspectRatio="none">
        <path d="M0,70 C200,20 380,24 560,64 C740,104 900,96 1080,58 C1240,26 1360,36 1440,52 L1440,150 L0,150 Z" fill="#a9dc84" />
        <path d="M0,104 C220,70 420,76 640,100 C860,124 1060,116 1240,92 C1340,80 1400,82 1440,86 L1440,150 L0,150 Z" fill="#85c95d" />
        <path d="M0,132 C240,116 480,118 720,128 C960,138 1200,134 1440,124 L1440,150 L0,150 Z" fill="#294936" />
      </svg>
      <Deco src={img.tree} size={0} className="bottom-[34%] left-[3%] !size-[54px] lg:!size-[84px]" />
      <Deco src={img.house} size={0} className="right-[4%] bottom-[34%] !size-[50px] lg:!size-[78px]" />
      <Deco src={img.ewe} size={0} className="anim-bob bottom-[22%] left-[22%] !size-[56px] lg:!size-[86px]" />
      <Deco src={img.ram} size={0} flip className="anim-bob delay-2 right-[26%] bottom-[24%] !size-[52px] lg:!size-[78px]" />
      <Deco src={img.chickFront} size={0} className="anim-hop bottom-[20%] left-[48%] !size-[30px] lg:!size-[42px]" />
      <Deco src={img.tulip} size={0} className="anim-sway bottom-[18%] left-[12%] !size-[24px] lg:!size-[32px]" />
      <Deco src={img.blossom} size={0} className="anim-sway delay-2 bottom-[30%] left-[36%] !size-[20px] lg:!size-[28px]" />
      <Deco src={img.hibiscus} size={0} className="anim-sway delay-1 right-[14%] bottom-[18%] !size-[24px] lg:!size-[32px]" />
      <Deco src={img.clover} size={0} className="anim-sway delay-3 right-[40%] bottom-[18%] !size-[20px] lg:!size-[26px]" />
      <Deco src={img.butterfly} size={0} className="anim-flutter top-[4%] left-[60%] !size-[24px] lg:!size-[30px]" />
    </div>
  );
}
