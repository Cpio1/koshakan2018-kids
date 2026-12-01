import type { ReactNode } from "react";

type Tone = "grass" | "sky" | "sun" | "orange" | "pink";

const TONES: Record<Tone, { pill: string; sub: string; line: string }> = {
  grass: { pill: "bg-grass text-ink", sub: "text-grass-deep", line: "#a6dd72" },
  sky: { pill: "bg-sky text-ink", sub: "text-sky-deep", line: "#83ccf4" },
  sun: { pill: "bg-sun text-ink", sub: "text-orange-deep", line: "#f9d849" },
  orange: { pill: "bg-orange text-ink", sub: "text-orange-deep", line: "#ffaf75" },
  pink: { pill: "bg-pink text-ink", sub: "text-pink-deep", line: "#f49aaf" },
};

/** Заголовок раздела: цветной ярлык, h2 с волнистым подчёркиванием и рукописный подзаголовок */
export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  icon,
  align = "center",
  tone = "grass",
  className = "",
}: {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  align?: "center" | "left";
  tone?: Tone;
  className?: string;
}) {
  const t = TONES[tone];
  return (
    <div className={`${align === "center" ? "text-center" : "text-left"} ${className}`}>
      {eyebrow && eyebrow !== title && (
        <div className="short:hidden">
          <p
          className={`mb-2 inline-flex -rotate-2 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold tracking-wide uppercase shadow-[0_3px_0_rgba(41,73,54,0.12)] lg:text-[13px] ${t.pill}`}
        >
          {icon}
          {eyebrow}
          </p>
        </div>
      )}
      <h2 id={id} className="font-display text-h2 font-bold text-balance text-ink">
        <span className="relative inline-block">
          <svg aria-hidden="true" className="pointer-events-none absolute top-0 -left-7 hidden size-5 -rotate-12 sm:block" viewBox="0 0 24 24">
            <path d="M12,1 L14.6,8.6 L22.6,8.8 L16.2,13.6 L18.6,21.4 L12,16.8 L5.4,21.4 L7.8,13.6 L1.4,8.8 L9.4,8.6 Z" fill={t.line} />
          </svg>
          <svg aria-hidden="true" className="pointer-events-none absolute -top-2 -right-6 hidden size-5 sm:block" viewBox="0 0 24 24">
            <circle cx="6" cy="16" r="4" fill={t.line} opacity="0.9" />
            <circle cx="16" cy="7" r="3" fill={t.line} opacity="0.6" />
            <circle cx="19" cy="17" r="2" fill={t.line} opacity="0.45" />
          </svg>
          {title}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 left-[8%] h-[10px] w-[84%] lg:-bottom-2.5 lg:h-[12px]"
          viewBox="0 0 200 12"
          preserveAspectRatio="none"
        >
          <path d="M2,7 C20,1 34,11 52,6 C70,1 84,11 102,6 C120,1 134,11 152,6 C170,1 184,11 198,6" fill="none" stroke={t.line} strokeWidth="4" strokeLinecap="round" />
        </svg>
        </span>
      </h2>
      {subtitle && <p className={`text-hand mt-3 text-[1.3rem] leading-tight lg:text-[1.65rem] ${t.sub}`}>{subtitle}</p>}
    </div>
  );
}
