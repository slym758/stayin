import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/core/icons";

function Tag({ children }: { children: string }) {
  return (
    <span className="bg-chalk border-ink rounded-full border px-2.5 py-1 text-xs font-semibold whitespace-nowrap">
      {children}
    </span>
  );
}

/** Input → tool → output, drawn as the picture of a featured tool. */
export function FlowArt({
  icon,
  from,
  to,
}: {
  icon: IconName;
  from: string[];
  to: string[];
}) {
  const arrow = (
    <ArrowRight
      size={16}
      className="text-graphite shrink-0"
      aria-hidden="true"
    />
  );
  return (
    <div className="flex items-center gap-2.5" aria-hidden="true">
      {from.length > 0 && (
        <>
          <span className="flex flex-col items-end gap-1">
            {from.slice(0, 2).map((f) => (
              <Tag key={f}>{f}</Tag>
            ))}
          </span>
          {arrow}
        </>
      )}
      <span className="cat-tile ease-soft grid size-16 shrink-0 place-items-center rounded-[20px] transition-transform group-hover:-translate-y-1">
        <Icon name={icon} size={28} />
      </span>
      {to.length > 0 && (
        <>
          {arrow}
          <span className="flex flex-col items-start gap-1">
            {to.slice(0, 2).map((f) => (
              <Tag key={f}>{f}</Tag>
            ))}
          </span>
        </>
      )}
    </div>
  );
}

/** One-line "PDF → JPG, PNG" for compact cards. */
export function flowText(from: string[], to: string[]): string {
  if (from.length && to.length) return `${from.join(", ")} → ${to.join(", ")}`;
  return [...from, ...to].join(", ");
}
