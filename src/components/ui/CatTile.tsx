import type { CSSProperties } from "react";
import type { IconName } from "@/core/icons";
import { Icon } from "./Icon";

/** Vivid tile colour of each category pastel, taken from the "Cam" design. */
const VIVID: Record<string, string> = {
  "#C7BFF3": "#ff6a3d", // image
  "#F5B7A5": "#f0444f", // pdf
  "#E9B8E4": "#8f5bff", // ai
  "#AEE0C8": "#10b29a", // data
  "#B4D5F3": "#2f6bff", // developer
  "#F2DC96": "#e5489c", // text
  "#F8C79E": "#f5a400", // design
  "#F3B3C5": "#0ea5e9", // media
  "#CCDCAA": "#6b7fa8", // files: slate blue, so its glow reads as colour and not white
  "#E4D1AE": "#22a55a", // utilities
  "#A6DAD6": "#b07a3c", // business
  "#BFC9F6": "#06b6d4", // social
  "#C2CEDA": "#5b5fe8", // security
};

/**
 * Inline style that sets the category accent for an element and its children:
 * --cat is the soft pastel for washes, --cat-v the vivid colour for icon tiles.
 */
export function catStyle(color: string | undefined): CSSProperties | undefined {
  if (!color) return undefined;
  const vivid = VIVID[color.toUpperCase()];
  return (vivid
    ? { "--cat": color, "--cat-v": vivid }
    : { "--cat": color }) as unknown as CSSProperties;
}

/** An icon on its category's pastel: the shared marker of a category across the site. */
export function CatTile({
  icon,
  color,
  size = 18,
  className = "size-[38px] rounded-[16px]",
}: {
  icon: IconName;
  color?: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      style={catStyle(color)}
      className={`cat-tile grid shrink-0 place-items-center ${className}`}
      aria-hidden="true"
    >
      <Icon name={icon} size={size} />
    </span>
  );
}
