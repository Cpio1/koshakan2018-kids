import { memo } from "react";
import { Deco, img } from "../Decorations";

const FLOWERS = [img.tulip, img.blossom, img.hibiscus, img.whiteFlower, img.sunflower, img.rose, img.blossom, img.tulip, img.whiteFlower];

/** Цветочная гирлянда по верхнему краю галереи (декор, только на десктопе) */
export const FlowerGarland = memo(function FlowerGarland() {
  return (
    <div aria-hidden="true" className="deco inset-x-0 top-0 hidden h-[44px] lg:block">
      <svg className="deco inset-0 h-full w-full" viewBox="0 0 1440 44" preserveAspectRatio="none">
        <path d="M0,4 Q180,40 360,10 T720,10 T1080,10 T1440,6" fill="none" stroke="#a6dd72" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
      </svg>
      {FLOWERS.map((src, i) => (
        <Deco
          key={i}
          src={src}
          size={i % 2 ? 22 : 26}
          className={`anim-sway ${i % 3 === 1 ? "delay-1" : i % 3 === 2 ? "delay-2" : ""}`}
          style={{ left: `${4 + i * 11.5}%`, top: i % 2 ? 6 : 14 }}
        />
      ))}
    </div>
  );
});
