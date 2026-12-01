/**
 * Декоративные элементы «Солнечной поляны».
 * - Дети — готовые мультяшные иллюстрации Openclipart (CC0, автор oksmith), см. public/images/CREDITS.md.
 * - Цветы, бабочки, облака, игрушки и фрукты — готовые 3D-иллюстрации Microsoft Fluent (MIT).
 * SVG используется только для фона: холмы, волны-переходы, радуга-дуга, солнечные лучи.
 * Все элементы aria-hidden, pointer-events: none и позиционированы абсолютно.
 */
import { memo, type CSSProperties } from "react";
import { asset } from "@/lib/asset";

const D = "/images/decorations/";
const K = "/images/kids/";

export const img = {
  // Дети (Openclipart, CC0)
  kidsFriends: `${K}friends.webp`,
  kidsHands: `${K}hand-in-hand.webp`,
  kidsCheer: `${K}cheer-teddy.webp`,
  kidsDancing: `${K}dancing.webp`,
  kidsBlocks: `${K}blocks-play.webp`,
  kidsReading: `${K}reading-girl.webp`,
  kidsBalloons: `${K}balloon-friends.webp`,
  kidsCircle: `${K}circle.webp`,
  kidsSpeech: `${K}speech-lesson.webp`,
  // Небо и поляна
  sun: `${D}sun.webp`,
  sunFace: `${D}sun-face.webp`,
  cloud: `${D}cloud.webp`,
  rainbow: `${D}rainbow.webp`,
  blossom: `${D}blossom.webp`,
  whiteFlower: `${D}white-flower.webp`,
  tulip: `${D}tulip.webp`,
  sunflower: `${D}sunflower.webp`,
  hibiscus: `${D}hibiscus.webp`,
  rose: `${D}rose.webp`,
  rosette: `${D}rosette.webp`,
  cherry: `${D}cherry-blossom.webp`,
  butterfly: `${D}butterfly.webp`,
  bee: `${D}bee.webp`,
  ladybug: `${D}ladybug.webp`,
  tree: `${D}tree2.webp`,
  herb: `${D}herb.webp`,
  seedling: `${D}seedling.webp`,
  clover: `${D}clover.webp`,
  shamrock: `${D}shamrock.webp`,
  sparkles: `${D}sparkles.webp`,
  star: `${D}star.webp`,
  glowingStar: `${D}glowing-star.webp`,
  kite: `${D}kite.webp`,
  balloon: `${D}balloon.webp`,
  bubbles: `${D}bubbles.webp`,
  ribbon: `${D}ribbon.webp`,
  confetti: `${D}confetti.webp`,
  partyPopper: `${D}party-popper.webp`,
  balloons: "/images/groups/balloons.webp",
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
  /** Соотношение сторон для не квадратных иллюстраций (ширина / высота) */
  ratio?: number;
};

/** Небольшая декоративная иллюстрация (абсолютное позиционирование задаётся через className) */
export const Deco = memo(function Deco({ src, size, className = "", style, eager, flip, ratio = 1 }: DecoProps) {
  return (
    <span aria-hidden="true" className={`deco block ${className}`} style={{ width: size, height: size / ratio, ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(src)}
        alt=""
        width={Math.round(size) || 64}
        height={Math.round(size / ratio) || 64}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className={`block h-full w-full object-contain ${flip ? "-scale-x-100" : ""}`}
      />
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
  ratio = 1,
}: {
  src: string;
  size: number;
  className?: string;
  alt?: string;
  eager?: boolean;
  flip?: boolean;
  ratio?: number;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(src)}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      width={Math.round(size) || 64}
      height={Math.round(size / ratio) || 64}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={`pointer-events-none select-none object-contain ${flip ? "-scale-x-100" : ""} ${className}`}
      style={size ? { width: size, height: size / ratio } : undefined}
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
      className={`deco bottom-[-1px] left-0 h-[30px] w-full sm:h-[44px] lg:h-[60px] ${flip ? "-scale-x-100" : ""} ${className}`}
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
    >
      <path d={paths[variant]} fill={fill} opacity="0.55" transform="translate(0,-14)" />
      <path d={paths[variant]} fill={fill} />
    </svg>
  );
}

/** Многослойные зелёные холмы. last = цвет последнего слоя (верх следующего раздела) */
export function Hills({ last, className = "" }: { last: string; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`deco bottom-[-1px] left-0 w-full ${className}`}
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
    >
      <path d="M0,120 C160,40 340,30 520,92 C640,134 760,140 900,96 C1080,40 1260,34 1440,90 L1440,220 L0,220 Z" fill="#c4eb9c" />
      <path d="M0,150 C200,90 380,96 560,140 C740,184 880,170 1040,128 C1200,86 1330,96 1440,124 L1440,220 L0,220 Z" fill="#a6dd72" />
      <path d="M0,182 C220,150 420,150 640,174 C860,198 1060,196 1240,172 C1340,160 1400,160 1440,166 L1440,220 L0,220 Z" fill={last} />
    </svg>
  );
}

/** Радуга-дуга (фон). Ширина задаётся через className */
export function RainbowArc({ className = "", opacity = 1 }: { className?: string; opacity?: number }) {
  const colors = ["#f49aaf", "#ffaf75", "#f9d849", "#a6dd72", "#83ccf4", "#b9a7f2"];
  return (
    <svg aria-hidden="true" className={`deco ${className}`} viewBox="0 0 400 210" style={{ opacity }}>
      {colors.map((c, i) => (
        <path
          key={c}
          d={`M${20 + i * 16},200 A${180 - i * 16},${180 - i * 16} 0 0 1 ${380 - i * 16},200`}
          fill="none"
          stroke={c}
          strokeWidth="16"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

/** Солнечные лучи (фон) — мягкий веер из полупрозрачных треугольников */
export function Sunburst({ className = "", color = "#fff6cf", rays = 18 }: { className?: string; color?: string; rays?: number }) {
  const step = 360 / rays;
  return (
    <svg aria-hidden="true" className={`deco ${className}`} viewBox="-100 -100 200 200">
      {Array.from({ length: rays }, (_, i) => {
        const a1 = ((i * step - step / 4) * Math.PI) / 180;
        const a2 = ((i * step + step / 4) * Math.PI) / 180;
        const r = 100;
        return (
          <path
            key={i}
            d={`M0,0 L${(Math.cos(a1) * r).toFixed(2)},${(Math.sin(a1) * r).toFixed(2)} L${(Math.cos(a2) * r).toFixed(2)},${(Math.sin(a2) * r).toFixed(2)} Z`}
            fill={color}
          />
        );
      })}
    </svg>
  );
}

/** Цветная «лента» — волнистая линия для динамичных разделов (фон) */
export function RibbonLine({ className = "", color = "#f49aaf", variant = 1 }: { className?: string; color?: string; variant?: 1 | 2 }) {
  const d =
    variant === 1
      ? "M-10,60 C80,10 160,110 260,60 C360,10 440,110 540,60 C640,10 720,110 820,60"
      : "M-10,50 C100,100 180,0 300,50 C420,100 500,0 620,50 C740,100 800,20 820,40";
  return (
    <svg aria-hidden="true" className={`deco ${className}`} viewBox="0 0 810 120" preserveAspectRatio="none">
      <path d={d} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" />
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
