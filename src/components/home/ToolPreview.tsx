import type { Locale } from "@/i18n/config";

/**
 * Small drawings that show what a tool does at a glance, used on the home
 * page's featured cards. Decorative only: the card title carries the meaning.
 */
const copy = {
  tr: { before: "Önce", after: "Sonra", strong: "Çok güçlü", keys: ["ad", "araç", "yerel"] },
  en: { before: "Before", after: "After", strong: "Very strong", keys: ["name", "tools", "local"] },
};

const QR = [
  "111111101011001111111",
  "100000101101101000001",
  "101110100110101011101",
  "101110101011001011101",
  "101110100101101011101",
  "100000101100101000001",
  "111111101010101111111",
  "000000001101100000000",
  "110101110010111010110",
  "011010001101000101101",
  "101101111010110110011",
  "010010000111001001010",
  "111011101001110111001",
  "000000001011010010110",
  "111111101100111010011",
  "100000100011001101100",
  "101110101110110010111",
  "101110100100011101000",
  "101110101011100110101",
  "100000101100011001011",
  "111111101010110101110",
];

export function ToolPreview({ id, locale, count }: { id: string; locale: Locale; count: number }) {
  const c = copy[locale];
  switch (id) {
    case "compress-image":
      return (
        <div className="w-full max-w-sm space-y-4">
          <div>
            <div className="mb-1.5 flex justify-between text-sm font-semibold"><span>{c.before}</span><span className="tabular-nums">{locale === "tr" ? "4,2 MB" : "4.2 MB"}</span></div>
            <div className="bg-ink/15 h-3 rounded-full" />
          </div>
          <div>
            <div className="mb-1.5 flex justify-between text-sm font-semibold"><span>{c.after}</span><span className="tabular-nums">980 KB</span></div>
            <div className="h-3 w-[23%] rounded-full bg-[var(--cat-v)]" />
          </div>
          <p className="text-[clamp(44px,6vw,72px)] leading-none font-extrabold tracking-[-0.05em] tabular-nums">−77%</p>
        </div>
      );
    case "merge-pdf":
      return (
        <div className="flex items-center gap-4">
          <div className="relative h-20 w-24">
            {[0, 1, 2].map((i) => (
              <span key={i} className="border-ink absolute h-16 w-12 rounded-[8px] border bg-[var(--paper-solid)] shadow-sm" style={{ left: i * 18, top: i * 4, rotate: `${(i - 1) * 8}deg` }}>
                <span className="mx-2 mt-3 block h-1 rounded-full bg-[var(--cat-v)]" />
                <span className="bg-ink/15 mx-2 mt-1.5 block h-1 rounded-full" />
                <span className="bg-ink/15 mx-2 mt-1.5 block h-1 w-5 rounded-full" />
              </span>
            ))}
          </div>
          <span className="text-graphite text-2xl" aria-hidden="true">→</span>
          <span className="border-ink relative h-20 w-15 rounded-[9px] border bg-[var(--paper-solid)] shadow-[4px_4px_0_-1px_var(--paper-solid),4px_4px_0_0_var(--edge),8px_8px_0_-1px_var(--paper-solid),8px_8px_0_0_var(--edge)]">
            {[0, 1, 2, 3].map((i) => <span key={i} className={`mx-2 mt-2.5 block h-1 rounded-full ${i === 0 ? "bg-[var(--cat-v)]" : "bg-ink/15"}`} />)}
          </span>
        </div>
      );
    case "json-formatter":
      return (
        <pre className="bg-paper border-ink w-full overflow-hidden rounded-[14px] border p-3 font-mono text-[12px] leading-relaxed">
          <span className="text-graphite">{"{"}</span>{"\n"}
          {"  "}<span className="text-[color-mix(in_oklab,var(--cat-v)_65%,var(--ink))]">&quot;{c.keys[0]}&quot;</span>: <span className="text-[color-mix(in_oklab,#10b29a_70%,var(--ink))]">&quot;Stayin&quot;</span>,{"\n"}
          {"  "}<span className="text-[color-mix(in_oklab,var(--cat-v)_65%,var(--ink))]">&quot;{c.keys[1]}&quot;</span>: <span className="text-[color-mix(in_oklab,#e5489c_70%,var(--ink))]">{count}</span>,{"\n"}
          {"  "}<span className="text-[color-mix(in_oklab,var(--cat-v)_65%,var(--ink))]">&quot;{c.keys[2]}&quot;</span>: <span className="text-[color-mix(in_oklab,#f5a400_75%,var(--ink))]">true</span>{"\n"}
          <span className="text-graphite">{"}"}</span>
        </pre>
      );
    case "password-generator":
      return (
        <div className="w-full space-y-2.5">
          <p className="bg-paper border-ink truncate rounded-[12px] border px-3 py-2 font-mono text-sm font-semibold tracking-wide">k9#Qv!t2Zr@8mWp</p>
          <div className="flex gap-1">{[0, 1, 2, 3].map((i) => <span key={i} className="h-1.5 flex-1 rounded-full bg-[var(--cat-v)]" />)}</div>
          <p className="text-graphite text-xs font-semibold">{c.strong}</p>
        </div>
      );
    case "qr-generator":
      return (
        <svg viewBox="0 0 21 21" className="size-24 rounded-[6px] bg-white p-1.5" shapeRendering="crispEdges">
          {QR.flatMap((row, y) => [...row].map((b, x) => (b === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#15161c" /> : null)))}
        </svg>
      );
    case "color-palette":
      return (
        <div className="flex w-full overflow-hidden rounded-[14px] shadow-sm">
          {["#2c2366", "#5b5fe8", "#ff6a3d", "#f5a400", "#10b29a"].map((h) => <span key={h} className="h-16 flex-1" style={{ background: h }} />)}
        </div>
      );
    case "remove-background-color":
      return (
        <div className="grid size-24 place-items-center overflow-hidden rounded-[14px] bg-[repeating-conic-gradient(#d8dbe6_0_25%,#ffffff_0_50%)] bg-[length:14px_14px]">
          <span className="size-14 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff8,transparent_45%),var(--cat-v)] shadow-lg" />
        </div>
      );
    default:
      return null;
  }
}
