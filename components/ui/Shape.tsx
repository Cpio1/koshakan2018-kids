import type { CSSProperties, ReactNode } from "react";

/**
 * Фигурная рамка: облако, волна, цветок, капля и т. д.
 * shape — CSS-класс фигуры (mask-cloud, mask-wavy, mask-flower, shape-drop, shape-egg…).
 * border — толщина белой (или цветной) окантовки в px, повторяющей форму фигуры.
 * Тень рисуется отдельным статичным слоем, поэтому анимации внутри не перерисовывают фильтр.
 */
export function Shape({
  shape,
  border = 0,
  borderColor = "#ffffff",
  shadow = "0 18px 26px rgba(41,73,54,0.22)",
  className = "",
  innerClassName = "",
  style,
  children,
}: {
  shape: string;
  border?: number;
  borderColor?: string;
  shadow?: string | false;
  className?: string;
  innerClassName?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div className={`relative ${className}`} style={style}>
      {(border > 0 || shadow) && (
        <div aria-hidden="true" className="absolute inset-0" style={shadow ? { filter: `drop-shadow(${shadow})` } : undefined}>
          <div className={`absolute inset-0 ${shape}`} style={{ background: borderColor }} />
        </div>
      )}
      <div className={`absolute overflow-hidden ${shape} ${innerClassName}`} style={{ inset: border }}>
        {children}
      </div>
    </div>
  );
}
