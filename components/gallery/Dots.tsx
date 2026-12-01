"use client";

/** Индикаторы страниц галереи */
export function Dots({
  count,
  current,
  onSelect,
  label,
}: {
  count: number;
  current: number;
  onSelect: (i: number) => void;
  label: (n: number) => string;
}) {
  if (count < 2) return null;
  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={label(i + 1)}
          aria-current={i === current ? "true" : undefined}
          onClick={() => onSelect(i)}
          className="grid h-6 min-w-6 place-items-center"
        >
          <span
            className={`block h-2.5 rounded-full transition-all duration-300 ${i === current ? "w-6 bg-grass-deep" : "w-2.5 bg-grass/45"}`}
          />
        </button>
      ))}
    </div>
  );
}
