import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";

/**
 * Small drawings that show what a tool does at a glance, used on the home
 * page's featured cards. Decorative only: the card title carries the meaning.
 */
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

export function ToolPreview({
  id,
  locale,
  count,
  copy: c,
}: {
  id: string;
  locale: Locale;
  count: number;
  /** The locale's sample content (`t.preview`). */
  copy: Dictionary["preview"];
}) {
  const num = (n: number, o?: Intl.NumberFormatOptions) =>
    new Intl.NumberFormat(locale, o).format(n);
  switch (id) {
    case "compress-image":
      return (
        <div className="w-full max-w-sm space-y-4">
          <div>
            <div className="mb-1.5 flex justify-between text-sm font-semibold">
              <span>{c.before}</span>
              <span className="tabular-nums">{num(4.2)} MB</span>
            </div>
            <div className="bg-ink/15 h-3 rounded-full" />
          </div>
          <div>
            <div className="mb-1.5 flex justify-between text-sm font-semibold">
              <span>{c.after}</span>
              <span className="tabular-nums">980 KB</span>
            </div>
            <div className="h-3 w-[23%] rounded-full bg-[var(--cat-v)]" />
          </div>
          <p className="text-[clamp(44px,6vw,72px)] leading-none font-extrabold tracking-[-0.05em] tabular-nums">
            −77%
          </p>
        </div>
      );
    case "merge-pdf":
      return (
        <div className="flex items-center gap-4">
          <div className="relative h-20 w-24">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="border-ink absolute h-16 w-12 rounded-[8px] border bg-[var(--paper-solid)] shadow-sm"
                style={{
                  left: i * 18,
                  top: i * 4,
                  rotate: `${(i - 1) * 8}deg`,
                }}
              >
                <span className="mx-2 mt-3 block h-1 rounded-full bg-[var(--cat-v)]" />
                <span className="bg-ink/15 mx-2 mt-1.5 block h-1 rounded-full" />
                <span className="bg-ink/15 mx-2 mt-1.5 block h-1 w-5 rounded-full" />
              </span>
            ))}
          </div>
          <span className="text-graphite text-2xl" aria-hidden="true">
            →
          </span>
          <span className="border-ink relative h-20 w-15 rounded-[9px] border bg-[var(--paper-solid)] shadow-[4px_4px_0_-1px_var(--paper-solid),4px_4px_0_0_var(--edge),8px_8px_0_-1px_var(--paper-solid),8px_8px_0_0_var(--edge)]">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={`mx-2 mt-2.5 block h-1 rounded-full ${i === 0 ? "bg-[var(--cat-v)]" : "bg-ink/15"}`}
              />
            ))}
          </span>
        </div>
      );
    case "json-formatter":
      return (
        <pre className="bg-paper border-ink w-full overflow-hidden rounded-[14px] border p-3 font-mono text-[12px] leading-relaxed">
          <span className="text-graphite">{"{"}</span>
          {"\n"}
          {"  "}
          <span className="text-[color-mix(in_oklab,var(--cat-v)_65%,var(--ink))]">
            &quot;{c.jsonKeys[0]}&quot;
          </span>
          :{" "}
          <span className="text-[color-mix(in_oklab,#10b29a_70%,var(--ink))]">
            &quot;Stayin&quot;
          </span>
          ,{"\n"}
          {"  "}
          <span className="text-[color-mix(in_oklab,var(--cat-v)_65%,var(--ink))]">
            &quot;{c.jsonKeys[1]}&quot;
          </span>
          :{" "}
          <span className="text-[color-mix(in_oklab,#e5489c_70%,var(--ink))]">
            {count}
          </span>
          ,{"\n"}
          {"  "}
          <span className="text-[color-mix(in_oklab,var(--cat-v)_65%,var(--ink))]">
            &quot;{c.jsonKeys[2]}&quot;
          </span>
          :{" "}
          <span className="text-[color-mix(in_oklab,#f5a400_75%,var(--ink))]">
            true
          </span>
          {"\n"}
          <span className="text-graphite">{"}"}</span>
        </pre>
      );
    case "password-generator":
      return (
        <div className="w-full space-y-2.5">
          <p className="bg-paper border-ink truncate rounded-[12px] border px-3 py-2 font-mono text-sm font-semibold tracking-wide">
            k9#Qv!t2Zr@8mWp
          </p>
          <div className="flex gap-1">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="h-1.5 flex-1 rounded-full bg-[var(--cat-v)]"
              />
            ))}
          </div>
          <p className="text-graphite text-xs font-semibold">{c.strong}</p>
        </div>
      );
    case "qr-generator":
      return (
        <svg
          viewBox="0 0 21 21"
          className="size-24 rounded-[6px] bg-white p-1.5"
          shapeRendering="crispEdges"
        >
          {QR.flatMap((row, y) =>
            [...row].map((b, x) =>
              b === "1" ? (
                <rect
                  key={`${x}-${y}`}
                  x={x}
                  y={y}
                  width="1"
                  height="1"
                  fill="#15161c"
                />
              ) : null,
            ),
          )}
        </svg>
      );
    case "color-palette":
      return (
        <div className="flex w-full overflow-hidden rounded-[14px] shadow-sm">
          {["#2c2366", "#5b5fe8", "#ff6a3d", "#f5a400", "#10b29a"].map((h) => (
            <span key={h} className="h-16 flex-1" style={{ background: h }} />
          ))}
        </div>
      );
    case "remove-background-color":
      return (
        <div className="grid size-24 place-items-center overflow-hidden rounded-[14px] bg-[repeating-conic-gradient(#d8dbe6_0_25%,#ffffff_0_50%)] bg-[length:14px_14px]">
          <span className="size-14 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff8,transparent_45%),var(--cat-v)] shadow-lg" />
        </div>
      );
    case "add-text-to-image":
      return (
        <div className="relative aspect-[4/3] w-full max-w-64 overflow-hidden rounded-[16px] bg-[linear-gradient(180deg,#ffd6a5,#ff9a76_55%,#6b4c9a)] shadow-lg">
          <span className="absolute top-5 right-7 size-9 rounded-full bg-[#fff3c4]" />
          <span className="absolute -bottom-6 -left-4 h-24 w-40 rounded-[50%] bg-[#3d2c63]" />
          <span className="absolute -right-6 -bottom-8 h-28 w-44 rounded-[50%] bg-[#2a1f47]" />
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-3 rounded-[8px] border-2 border-dashed border-white/80 px-3 py-1 text-2xl font-extrabold whitespace-nowrap text-white [text-shadow:0_2px_8px_rgba(0,0,0,.35)]">
            {c.hello}
          </span>
        </div>
      );
    case "csv-json":
      return (
        <div className="flex w-full items-center justify-center gap-3">
          <div className="border-ink grid grid-cols-3 overflow-hidden rounded-[10px] border sheet text-[10px] font-semibold">
            {c.table.flat().map((x, i) => (
              <span
                key={i}
                className={`border-line border-b px-2 py-1 ${i < 3 ? "bg-[color-mix(in_oklab,var(--cat-v)_25%,transparent)]" : ""}`}
              >
                {x}
              </span>
            ))}
          </div>
          <span className="text-graphite text-xl" aria-hidden="true">
            →
          </span>
          <span className="bg-paper border-ink rounded-[10px] border px-2.5 py-1.5 font-mono text-[11px] leading-snug text-[color-mix(in_oklab,var(--cat-v)_65%,var(--ink))]">
            [{"{"}…{"}"},<br /> {"{"}…{"}"}]
          </span>
        </div>
      );
    case "word-counter":
      return (
        <div className="bg-paper border-ink relative w-full max-w-64 rounded-[14px] border p-4">
          {[100, 92, 97, 60].map((w, i) => (
            <span
              key={i}
              className="bg-ink/15 mb-2 block h-1.5 rounded-full"
              style={{ width: `${w}%` }}
            />
          ))}
          <span className="absolute -top-4 -right-3 rounded-full bg-[var(--cat-v)] px-3 py-1.5 text-sm font-extrabold text-white shadow-lg tabular-nums">
            248 {c.words}
          </span>
        </div>
      );
    case "box-shadow-generator":
      return (
        <div className="grid h-32 w-full place-items-center">
          <span className="size-24 rounded-[22px] sheet shadow-[0_2px_4px_rgba(0,0,0,.08),0_12px_24px_-6px_color-mix(in_oklab,var(--cat-v)_55%,transparent),0_30px_60px_-20px_color-mix(in_oklab,var(--cat-v)_70%,transparent)]" />
        </div>
      );
    case "audio-trimmer":
      return (
        <div className="relative flex h-24 w-full max-w-72 items-center gap-[3px]">
          {[
            30, 55, 40, 75, 60, 90, 45, 70, 100, 65, 80, 50, 85, 40, 60, 35, 70,
            45, 25, 40,
          ].map((h, i) => (
            <span
              key={i}
              className={`flex-1 rounded-full ${i >= 5 && i <= 13 ? "bg-[var(--cat-v)]" : "bg-ink/20"}`}
              style={{ height: `${h}%` }}
            />
          ))}
          <span className="absolute inset-y-0 left-[24%] w-[46%] rounded-[10px] border-2 border-[var(--cat-v)] bg-[color-mix(in_oklab,var(--cat-v)_12%,transparent)]" />
        </div>
      );
    case "zip-create":
      return (
        <div className="flex items-center gap-4">
          <div className="relative h-20 w-20">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="border-ink absolute h-14 w-11 rounded-[8px] border sheet shadow-sm"
                style={{
                  left: i * 12,
                  top: (2 - i) * 6,
                  rotate: `${(i - 1) * 10}deg`,
                }}
              />
            ))}
          </div>
          <span className="text-graphite text-2xl" aria-hidden="true">
            →
          </span>
          <span className="relative grid h-20 w-16 place-items-center rounded-[10px] bg-[var(--cat-v)] shadow-lg">
            <span className="absolute top-0 left-1/2 h-10 w-2 -translate-x-1/2 bg-[repeating-linear-gradient(180deg,#fff_0_3px,transparent_3px_6px)] opacity-80" />
            <span className="mt-6 rounded-[4px] bg-white px-1.5 text-[10px] font-extrabold text-[var(--cat-v)]">
              ZIP
            </span>
          </span>
        </div>
      );
    case "invoice-generator":
      return (
        <div className="border-ink w-full max-w-56 rotate-2 rounded-[12px] border sheet p-4 shadow-lg">
          <p className="text-sm font-extrabold">{c.invoice} #0042</p>
          {[70, 55, 62].map((w, i) => (
            <div key={i} className="mt-2 flex justify-between gap-3">
              <span
                className="bg-ink/15 h-1.5 rounded-full"
                style={{ width: `${w}%` }}
              />
              <span className="bg-ink/25 h-1.5 w-8 rounded-full" />
            </div>
          ))}
          <div className="border-line mt-3 flex justify-between border-t pt-2 text-sm font-extrabold">
            <span>{c.total}</span>
            <span className="text-[color-mix(in_oklab,var(--cat-v)_70%,var(--ink))] tabular-nums">
              {num(c.invoiceAmount, {
                style: "currency",
                currency: c.currency,
                maximumFractionDigits: 0,
              })}
            </span>
          </div>
        </div>
      );
    case "social-image":
      return (
        <div className="flex items-end gap-3">
          {[
            ["h-24 w-24", "1:1"],
            ["h-28 w-16", "9:16"],
            ["h-14 w-24", "16:9"],
          ].map(([cls, r]) => (
            <span
              key={r}
              className={`${cls} grid place-items-center rounded-[10px] border-2 border-[var(--cat-v)] bg-[color-mix(in_oklab,var(--cat-v)_16%,transparent)] text-xs font-extrabold text-[color-mix(in_oklab,var(--cat-v)_70%,var(--ink))]`}
            >
              {r}
            </span>
          ))}
        </div>
      );
    case "file-encrypt":
      return (
        <div className="relative">
          <span className="border-ink block h-24 w-20 rounded-[12px] border sheet p-3 shadow-sm">
            {[100, 80, 90, 60].map((w, i) => (
              <span
                key={i}
                className="bg-ink/15 mb-2 block h-1.5 rounded-full"
                style={{ width: `${w}%` }}
              />
            ))}
          </span>
          <span className="absolute -right-6 -bottom-4 grid size-14 place-items-center rounded-[16px] bg-[var(--cat-v)] text-white shadow-lg">
            <svg
              viewBox="0 0 24 24"
              className="size-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
          </span>
        </div>
      );
    default:
      return null;
  }
}
