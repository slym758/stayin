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
    <span style={catStyle(color)} className={`bg-cat grid shrink-0 place-items-center text-[#1A1915] shadow-[inset_0_1px_0_rgba(255,255,255,.55),0_6px_14px_-8px_color-mix(in_oklab,var(--cat)_90%,transparent)] ${className}`} aria-hidden="true">
      <Icon name={icon} size={size} />
    </span>
  );
}
