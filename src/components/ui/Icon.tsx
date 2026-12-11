import type { IconName } from "@/core/icons";

/** Bump when the icon set changes, so browsers fetch the new sprite. */
export const ICON_SPRITE = "/icons.svg?v=1";

/**
 * A tool or category icon. All icons live in one static sprite (/icons.svg,
 * built by src/app/icons.svg/route.tsx) that the browser downloads once and
 * caches, so pages carry a short <use> reference instead of the drawing and
 * no page ships the icon library's code.
 */
export function Icon({
  name,
  size = 18,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <use href={`${ICON_SPRITE}#${name}`} />
    </svg>
  );
}
