import type { ReactNode } from "react";

/** Заголовок раздела: цветной ярлык, h2 и рукописный подзаголовок */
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
  tone?: "grass" | "sky" | "sun" | "orange";
  className?: string;
}) {
  const tones = {
    grass: "bg-mint text-grass-deep ring-grass/40",
    sky: "bg-sky-soft text-sky-deep ring-sky/50",
    sun: "bg-sun-soft text-sun-deep ring-sun/60",
    orange: "bg-orange-soft text-orange-deep ring-orange/50",
  } as const;
  const sub = {
    grass: "text-grass-deep",
    sky: "text-sky-deep",
    sun: "text-orange-deep",
    orange: "text-orange-deep",
  } as const;
  return (
    <div className={`${align === "center" ? "text-center" : "text-left"} ${className}`}>
      {eyebrow && eyebrow !== title && (
        <p
          className={`mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold tracking-wide uppercase ring-1 lg:text-[13px] ${tones[tone]}`}
        >
          {icon}
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="font-display text-h2 font-bold text-balance text-ink">
        {title}
      </h2>
      {subtitle && (
        <p className={`text-hand mt-1 text-[1.45rem] leading-tight lg:text-[1.9rem] ${sub[tone]}`}>{subtitle}</p>
      )}
    </div>
  );
}
