import type { CSSProperties } from "react";
import { Clock } from "lucide-react";
import mainPhoto from "@/data/main-photo.json";
import { kindergarten } from "@/data/kindergarten";
import { asset, assetSrcSet } from "@/lib/asset";
import { Deco, RainbowArc, Sunburst, img } from "../Decorations";

type MainPhoto = { src: string | null; srcSet: string | null; width: number | null; height: number | null };
const photo = mainPhoto as MainPhoto;

/**
 * Главная композиция первого экрана: дети на солнечной цветочной поляне.
 * Если в public/images/main/ есть main-page.(jpg|png|webp) — вместо иллюстрации
 * показывается реальная фотография, а облака, цветы и бабочки остаются вокруг рамки.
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
  const frame = desktop ? "blob-frame aspect-[6/5] w-full" : "aspect-[16/10] w-full rounded-[36px_56px_36px_56px]";
  const k = desktop ? 1 : 0.6; // масштаб декоративных элементов вне рамки

  return (
    <div className="relative">
      {/* Солнечное свечение и радуга за рамкой */}
      <div aria-hidden="true" className="deco -inset-8 rounded-full bg-[radial-gradient(closest-side,rgba(249,216,73,0.6),transparent)]" />
      {desktop && <RainbowArc className="-top-[12%] left-[8%] z-0 w-[84%]" opacity={0.55} />}

      <figure
        className={`relative z-[1] overflow-hidden border-white bg-gradient-to-b from-[#6fc3f1] via-[#b4e3fa] to-[#e6f7ff] shadow-[0_28px_60px_-26px_rgba(26,108,156,0.6)] ${frame} ${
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
          <Meadow alt={alt} mobile={!desktop} />
        )}
      </figure>

      {/* Небольшие элементы вокруг рамки (видны и с фотографией) */}
      <Deco src={img.cloud} size={64 * k} eager className={`anim-drift z-[2] ${desktop ? "-top-[3%] -left-[6%]" : "-top-[9%] -left-[2%]"}`} />
      <Deco src={img.balloon} size={52 * k} eager className={`anim-float z-[2] ${desktop ? "top-[14%] -right-[5%]" : "-top-[10%] right-[4%]"}`} />
      <Deco src={img.glowingStar} size={30 * k} eager className="anim-twinkle top-[44%] -left-[3%] z-[2]" />
      <Deco src={img.tulip} size={42 * k} eager className="anim-sway -bottom-[3%] left-[6%] z-[2]" />
      <Deco src={img.blossom} size={34 * k} eager className="anim-sway delay-2 -bottom-[2%] left-[16%] z-[2]" />
      <Deco src={img.butterfly} size={38 * k} eager className={`anim-flutter z-[2] ${desktop ? "-top-[1%] right-[22%]" : "-top-[8%] left-[42%]"}`} />
      {desktop && <Deco src={img.ladybug} size={28} eager className="anim-hop delay-1 -bottom-[1%] left-[26%] z-[2]" />}

      {/* Плашка с режимом работы */}
      <div
        className={`absolute z-[3] flex items-center gap-2 rounded-full bg-white/95 font-bold text-ink shadow-[0_8px_20px_-8px_rgba(41,73,54,0.4)] ring-2 ring-sun ${
          desktop ? "right-[6%] -bottom-[2%] px-4 py-2 text-[15px]" : "right-2 -bottom-3 px-3 py-1.5 text-[12px]"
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

/** Иллюстрация: небо с солнцем и радугой, зелёные холмы, цветы и играющие дети */
function Meadow({ alt, mobile }: { alt: string; mobile: boolean }) {
  return (
    <div role="img" aria-label={alt} className="absolute inset-0">
      {/* Солнечные лучи из правого верхнего угла */}
      <span aria-hidden="true" className="deco -top-[45%] -right-[35%] block aspect-square w-[95%]">
        <Sunburst className="anim-spin-slow inset-0 h-full w-full opacity-60" color="#ffffff" rays={20} />
      </span>
      <Pct src={img.sun} w={mobile ? 15 : 19} style={{ right: "6%", top: "5%" }} className="anim-bob delay-1" />
      <span aria-hidden="true" className="deco top-[13%] -left-[6%] block w-[62%]">
        <RainbowArc className="!relative block h-auto w-full" opacity={0.85} />
      </span>
      <Pct src={img.cloud} w={20} style={{ left: "40%", top: "6%" }} className="anim-drift" />
      <Pct src={img.cloud} w={13} style={{ left: "64%", top: "30%" }} className="anim-drift-slow opacity-90" />

      {/* Холмы */}
      <svg aria-hidden="true" className="deco inset-x-0 bottom-0 h-[50%] w-full" viewBox="0 0 600 300" preserveAspectRatio="none">
        <path d="M0,90 C110,20 230,24 330,80 C420,128 520,70 600,52 L600,300 L0,300 Z" fill="#c4eb9c" />
        <path d="M0,150 C140,96 260,104 380,140 C480,170 540,150 600,130 L600,300 L0,300 Z" fill="#a6dd72" />
        <path d="M0,220 C160,190 300,196 440,214 C520,224 570,220 600,214 L600,300 L0,300 Z" fill="#86c95a" />
      </svg>

      <Pct src={img.tree} w={mobile ? 15 : 19} style={{ left: "2%", bottom: "34%" }} />
      <Pct src={img.balloons} w={mobile ? 11 : 14} ratio={0.85} style={{ right: "5%", bottom: "36%" }} className="anim-float delay-2" />

      {/* Дети */}
      <Pct src={img.kidsFriends} w={mobile ? 62 : 72} ratio={1.88} style={{ left: mobile ? "19%" : "14%", bottom: "6%" }} />

      {/* Цветочки на переднем плане */}
      <Pct src={img.tulip} w={8} style={{ left: "4%", bottom: "4%" }} className="anim-sway" />
      <Pct src={img.whiteFlower} w={6.5} style={{ left: "11%", bottom: "13%" }} className="anim-sway delay-2" />
      <Pct src={img.hibiscus} w={7} style={{ left: "84%", bottom: "4%" }} className="anim-sway delay-1" />
      <Pct src={img.sunflower} w={9} style={{ left: "90%", bottom: "14%" }} className="anim-sway delay-3" />
      <Pct src={img.blossom} w={6} style={{ left: "50%", bottom: "2%" }} className="anim-sway delay-2" />
      <Pct src={img.butterfly} w={7} style={{ left: "30%", top: "34%" }} className="anim-flutter" />
    </div>
  );
}

/** Картинка с шириной в процентах от сцены */
function Pct({
  src,
  w,
  style,
  className = "",
  ratio = 1,
}: {
  src: string;
  w: number;
  style: CSSProperties;
  className?: string;
  ratio?: number;
}) {
  return (
    <span aria-hidden="true" className={`deco block ${className}`} style={{ width: `${w}%`, aspectRatio: String(ratio), ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(src)}
        alt=""
        width={Math.round(256 * ratio)}
        height={256}
        loading="eager"
        decoding="async"
        draggable={false}
        className="block h-full w-full object-contain"
      />
    </span>
  );
}
