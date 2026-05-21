import type { CSSProperties } from "react";
import type { ConfigItem } from "@/lib/types";

type VisualAssetProps = {
  item: ConfigItem;
  className?: string;
  style?: CSSProperties;
  compact?: boolean;
};

export function VisualAsset({ item, className = "", style, compact = false }: VisualAssetProps) {
  return (
    <div
      className={`visual-asset ${item.visual} ${compact ? "is-compact" : ""} ${className}`}
      style={style}
      aria-hidden="true"
    />
  );
}
