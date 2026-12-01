import type { CSSProperties } from "react";
import { Clock } from "lucide-react";
import mainPhoto from "@/data/main-photo.json";
import { kindergarten } from "@/data/kindergarten";
import { asset, assetSrcSet } from "@/lib/asset";
import { Deco, Fence, img } from "../Decorations";

type MainPhoto = { src: string | null; srcSet: string | null; width: number | null; height: number | null };
const photo = mainPhoto as MainPhoto;

/**
 * Главная композиция первого экрана: сказочный луг с барашками.
 * Если в public/images/main/ есть main-page.(jpg|png|webp) — вместо иллюстрации
 * показывается реальная фотография, а барашки остаются вокруг рамки.
 * Все позиции внутри рамки заданы в процентах, поэтому сцена масштабируется.
 */
export function HeroScene({
  variant,
  alt,
  photoAlt,
  hoursLabel,
}: {
  variant: "desktop" | "mobile";
  alt: string;
  photoAlt: string;
  hoursLabel: string;
}) {
  const desktop = variant === "desktop";
  const frame = desktop ? "blob-frame aspect-[6/5] w-full" : "aspect-[16/10] w-full rounded-[32px_48px_32px_48px]";
  const k = desktop ? 1 : 0.62; // масштаб декоративных фигурок вне рамки

  return (
    <div className="relative">
      {/* Мягкое свечение за рамкой */}
      <div aria-hidden="true" className="deco -inset-6 rounded-full bg-[radial-gradient(closest-side,rgba(255,214,90,0.55),transparent)]" />

      <figure
        className={`relative z-[1] overflow-hidden border-white bg-gradient-to-b from-[#7cc7ea] via-[#b6e3f5] to-[#e9f8ff] shadow-[0_24px_60px_-24px_rgba(31,116,160,0.55)] ${frame} ${
          desktop ? "border-[10px]" : "border-[6px]"
        }`}
      >
        {photo.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={asset(photo.src)}
            srcSet={assetSrcSet(photo.srcSet)}
            sizes={desktop ? "(min-width: 1024px) 560px, 100vw" : "100vw"}
            width={photo.width ?? undefined}
            height={photo.height ?? undefined}
            alt={photoAlt}
            fetchPriority="high"
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <Meadow alt={alt} />
        )}
      </figure>

      {/* Барашки и цветы вокруг рамки (видны и с фотографией) */}
      {photo.src && (
        <>
          <Deco src={img.ewe} size={130 * k} eager className="anim-bob -bottom-[6%] -left-[4%] z-[2]" />
          <Deco src={img.ram} size={84 * k} eager flip className="anim-bob delay-2 -top-[4%] -right-[2%] z-[2]" />
        </>
      )}
      <Deco src={img.tulip} size={40 * k} eager className="anim-sway -bottom-[3%] left-[30%] z-[2]" />
      <Deco src={img.blossom} size={34 * k} eager className="anim-sway delay-2 -bottom-[2%] left-[40%] z-[2]" />
      <Deco src={img.butterfly} size={38 * k} eager className={`anim-flutter z-[2] ${desktop ? "-top-[2%] left-[6%]" : "-top-[7%] left-[38%]"}`} />
      <Deco src={img.bee} size={30 * k} eager className="anim-flutter delay-2 top-[18%] -right-[3%] z-[2]" />

      {/* Плашка с режимом работы */}
      <div
        className={`absolute z-[3] flex items-center gap-2 rounded-full bg-white/95 font-bold text-ink shadow-[0_8px_20px_-8px_rgba(41,73,54,0.4)] ring-2 ring-sun ${
          desktop ? "right-[6%] -bottom-[2%] px-4 py-2 text-[14px]" : "right-2 -bottom-3 px-3 py-1.5 text-[12px]"
        }`}
      >
        <span className="grid size-6 place-items-center rounded-full bg-sun text-ink">
          <Clock className="size-3.5" aria-hidden="true" />
        </span>
        <span>
          <span className="sr-only">{hoursLabel}: </span>
          {kindergarten.hours}
        </span>
      </div>
    </div>
  );
}

/** Иллюстрация луга: небо, радуга, облака, холмы, заборчик, домик и барашки */
function Meadow({ alt }: { alt: string }) {
  return (
    <div role="img" aria-label={alt} className="absolute inset-0">
      <Pct src={img.sun} w={15} style={{ right: "15%", top: "9%" }} className="anim-bob delay-1" />
      <Pct src={img.rainbow} w={34} style={{ left: "4%", top: "6%" }} className="opacity-95" />
      <Pct src={img.cloud} w={20} style={{ left: "38%", top: "6%" }} className="anim-drift" />
      <Pct src={img.cloud} w={14} style={{ left: "62%", top: "26%" }} className="anim-drift-slow opacity-90" />

      {/* Холмы */}
      <svg aria-hidden="true" className="deco inset-x-0 bottom-0 h-[52%] w-full" viewBox="0 0 600 300" preserveAspectRatio="none">
        <path d="M0,90 C110,20 230,24 330,80 C420,128 520,70 600,52 L600,300 L0,300 Z" fill="#a9dc84" />
        <path d="M0,150 C140,96 260,104 380,140 C480,170 540,150 600,130 L600,300 L0,300 Z" fill="#85c95d" />
        <path d="M0,220 C160,190 300,196 440,214 C520,224 570,220 600,214 L600,300 L0,300 Z" fill="#6ab547" />
      </svg>

      <Pct src={img.tree} w={20} style={{ left: "3%", bottom: "38%" }} />
      <Pct src={img.house} w={21} style={{ right: "4%", bottom: "36%" }} />
      <Pct src={img.fir} w={11} style={{ right: "23%", bottom: "42%" }} />

      <span className="deco bottom-[22%] left-[22%] w-[52%]">
        <Fence className="!relative block h-auto w-full" posts={8} />
      </span>

      {/* Барашки */}
      <Pct src={img.ram} w={25} flip style={{ left: "58%", bottom: "16%" }} className="anim-bob delay-2" />
      <Pct src={img.ewe} w={40} style={{ left: "20%", bottom: "6%" }} className="anim-bob" />
      <Pct src={img.chick} w={9} style={{ left: "66%", bottom: "6%" }} className="anim-hop delay-1" />

      {/* Цветочки на переднем плане */}
      <Pct src={img.tulip} w={8} style={{ left: "6%", bottom: "4%" }} className="anim-sway" />
      <Pct src={img.blossom} w={7} style={{ left: "13%", bottom: "12%" }} className="anim-sway delay-2" />
      <Pct src={img.hibiscus} w={7.5} style={{ left: "80%", bottom: "4%" }} className="anim-sway delay-1" />
      <Pct src={img.sunflower} w={9} style={{ left: "88%", bottom: "12%" }} className="anim-sway delay-3" />
      <Pct src={img.clover} w={6} style={{ left: "52%", bottom: "3%" }} className="anim-sway delay-2" />
      <Pct src={img.butterfly} w={8} style={{ left: "47%", top: "36%" }} className="anim-flutter" />
    </div>
  );
}

/** Картинка с шириной в процентах от сцены */
function Pct({
  src,
  w,
  style,
  className = "",
  flip,
}: {
  src: string;
  w: number;
  style: CSSProperties;
  className?: string;
  flip?: boolean;
}) {
  return (
    <span aria-hidden="true" className={`deco block aspect-square ${className}`} style={{ width: `${w}%`, ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(src)}
        alt=""
        width={256}
        height={256}
        loading="eager"
        decoding="async"
        draggable={false}
        className={`block h-full w-full object-contain ${flip ? "-scale-x-100" : ""}`}
      />
    </span>
  );
}
