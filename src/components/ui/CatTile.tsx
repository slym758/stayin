import type { CSSProperties } from "react";
import type { IconName } from "@/core/icons";
import { Icon } from "./Icon";

/** Inline style that sets the category accent (--cat) for an element and its children. */
export function catStyle(color: string | undefined): CSSProperties | undefined {
  return color ? ({ "--cat": color } as CSSProperties) : undefined;
}

/** An icon on its category's pastel: the shared marker of a category across the site. */
export function CatTile({ icon, color, size = 18, className = "size-9 rounded-[10px]" }: { icon: IconName; color?: string; size?: number; className?: string }) {
  return (
    <span style={catStyle(color)} className={`bg-cat grid shrink-0 place-items-center border-[1.5px] border-ink text-[#1A1915] ${className}`} aria-hidden="true">
      <Icon name={icon} size={size} />
    </span>
  );
}
