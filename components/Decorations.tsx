/**
 * Декоративные элементы «Весёлой фермы».
 * Персонажи и цветы — готовые 3D-иллюстрации Microsoft Fluent Emoji (MIT, см. public/images/LICENSE-fluentui-emoji.txt).
 * SVG здесь используется только для фона: холмы, волны-переходы, заборчик, травка.
 * Все элементы aria-hidden, pointer-events: none и позиционированы абсолютно.
 */
import { memo, type CSSProperties } from "react";
import { asset } from "@/lib/asset";

const D = "/images/decorations/";
const M = "/images/mascots/";

export const img = {
  ewe: `${M}ewe.webp`,
  ram: `${M}ram.webp`,
  chick: `${M}chick.webp`,
  chickFront: `${M}chick-front.webp`,
  rabbit: `${M}rabbit.webp`,
  bird: `${M}bird.webp`,
  sun: `${D}sun.webp`,
  cloud: `${D}cloud.webp`,
  rainbow: `${D}rainbow.webp`,
  blossom: `${D}blossom.webp`,
  tulip: `${D}tulip.webp`,
  sunflower: `${D}sunflower.webp`,
  hibiscus: `${D}hibiscus.webp`,
  cherry: `${D}cherry-blossom.webp`,
  butterfly: `${D}butterfly.webp`,
  bee: `${D}bee.webp`,
  ladybug: `${D}ladybug.webp`,
  tree: `${D}tree.webp`,
  fir: `${D}fir.webp`,
  house: `${D}house.webp`,
  hut: `${D}hut.webp`,
  herb: `${D}herb.webp`,
  seedling: `${D}seedling.webp`,
  clover: `${D}clover.webp`,
  sparkles: `${D}sparkles.webp`,
  star: `${D}star.webp`,
  kite: `${D}kite.webp`,
  balloon: `${D}balloon.webp`,
  camera: "/images/contacts/camera.webp",
} as const;

type DecoProps = {
  src: string;
  size: number;
  className?: string;
  style?: CSSProperties;
  /** true — картинка над первым экраном, грузится сразу */
  eager?: boolean;
  flip?: boolean;
};

/** Небольшая декоративная иллюстрация (абсолютное позиционирование задаётся через className) */
export const Deco = memo(function Deco({ src, size, className = "", style, eager, flip }: DecoProps) {
  const inner = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(src)}
      alt=""
      width={size}
      height={size}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={`block h-full w-full object-contain ${flip ? "-scale-x-100" : ""}`}
    />
  );
  return (
    <span aria-hidden="true" className={`deco block ${className}`} style={{ width: size, height: size, ...style }}>
      {inner}
    </span>
  );
});

/** Иллюстрация в потоке (не абсолютная) — для карточек */
export const Pic = memo(function Pic({
  src,
  size,
  className = "",
  alt = "",
  eager,
  flip,
}: {
  src: string;
  size: number;
  className?: string;
  alt?: string;
  eager?: boolean;
  flip?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(src)}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      width={size}
      height={size}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={`pointer-events-none select-none object-contain ${flip ? "-scale-x-100" : ""} ${className}`}
      style={{ width: size, height: size }}
    />
  );
});

/** Волнообразный переход к следующему разделу: fill = цвет верха следующего раздела */
export function Wave({
  fill,
  className = "",
  variant = 1,
  flip = false,
}: {
  fill: string;
  className?: string;
  variant?: 1 | 2 | 3;
  flip?: boolean;
}) {
  const paths = {
    1: "M0,64 C180,10 360,10 540,44 C720,78 900,92 1080,60 C1260,28 1350,30 1440,42 L1440,120 L0,120 Z",
    2: "M0,40 C160,80 320,92 520,62 C720,32 860,8 1060,30 C1240,50 1360,74 1440,66 L1440,120 L0,120 Z",
    3: "M0,70 C120,40 260,26 420,46 C600,68 720,98 900,80 C1080,62 1220,20 1440,36 L1440,120 L0,120 Z",
  } as const;
  return (
    <svg
      aria-hidden="true"
      className={`deco bottom-[-1px] left-0 h-[34px] w-full sm:h-[48px] lg:h-[64px] ${flip ? "-scale-x-100" : ""} ${className}`}
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
    >
      <path d={paths[variant]} fill={fill} />
    </svg>
  );
}

/** Многослойные холмы для нижней части раздела. last = цвет последнего слоя (следующий раздел) */
export function Hills({ last, className = "" }: { last: string; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`deco bottom-[-1px] left-0 w-full ${className}`}
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
    >
      <path d="M0,120 C160,40 340,30 520,92 C640,134 760,140 900,96 C1080,40 1260,34 1440,90 L1440,220 L0,220 Z" fill="#a9dc84" />
      <path d="M0,150 C200,90 380,96 560,140 C740,184 880,170 1040,128 C1200,86 1330,96 1440,124 L1440,220 L0,220 Z" fill="#85c95d" />
      <path d="M0,182 C220,150 420,150 640,174 C860,198 1060,196 1240,172 C1340,160 1400,160 1440,166 L1440,220 L0,220 Z" fill={last} />
    </svg>
  );
}

/** Деревянный заборчик (фоновый элемент) */
export function Fence({ className = "", posts = 9 }: { className?: string; posts?: number }) {
  const w = posts * 40;
  return (
    <svg aria-hidden="true" className={`deco ${className}`} viewBox={`0 0 ${w} 70`} preserveAspectRatio="xMidYMax meet">
      <rect x="0" y="24" width={w} height="9" rx="4" fill="#d9a066" />
      <rect x="0" y="46" width={w} height="9" rx="4" fill="#d9a066" />
      {Array.from({ length: posts }, (_, i) => (
        <path
          key={i}
          d={`M${i * 40 + 8},70 L${i * 40 + 8},14 L${i * 40 + 17},4 L${i * 40 + 26},14 L${i * 40 + 26},70 Z`}
          fill="#f2c48d"
          stroke="#c98a4b"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

/** Травка по нижнему краю */
export function Grass({ className = "", fill = "#85c95d" }: { className?: string; fill?: string }) {
  const blades = Array.from({ length: 48 }, (_, i) => {
    const x = i * 30;
    const h = 16 + ((i * 7) % 13);
    return `M${x},40 Q${x + 6},${40 - h} ${x + 12},${40 - h - 4} Q${x + 10},${40 - h / 2} ${x + 18},40 Z`;
  }).join(" ");
  return (
    <svg aria-hidden="true" className={`deco left-0 w-full ${className}`} viewBox="0 0 1440 40" preserveAspectRatio="none">
      <path d={blades} fill={fill} />
    </svg>
  );
}

/** Ряд маленьких цветочков (для холмов) */
export function FlowerRow({
  items,
  className = "",
}: {
  items: { src: string; size: number; left: string; bottom: number; delay?: 0 | 1 | 2 | 3 }[];
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`deco inset-x-0 bottom-0 h-0 ${className}`}>
      {items.map((f, i) => (
        <Deco
          key={i}
          src={f.src}
          size={f.size}
          className={`anim-sway ${f.delay ? `delay-${f.delay}` : ""}`}
          style={{ left: f.left, bottom: f.bottom }}
        />
      ))}
    </div>
  );
}
