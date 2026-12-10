"use client";

import { useRef, useState } from "react";
import { useI18n } from "@/i18n/client";
import { evaluate, type Angle } from "@/calc/expr";
import { CopyButton } from "@/components/ui/CopyButton";

type Key = { l: string; ins?: string; act?: "ac" | "del" | "eq" | "ans"; kind?: "fn" | "op" | "num" | "eq" };
const K = (l: string, ins = l, kind: Key["kind"] = "num"): Key => ({ l, ins, kind });
const F = (l: string, ins = `${l}(`) => K(l, ins, "fn");
const O = (l: string, ins = l) => K(l, ins, "op");

const SCI: Key[] = [F("sin"), F("cos"), F("tan"), F("ln"), F("log"), F("sin⁻¹", "asin("), F("cos⁻¹", "acos("), F("tan⁻¹", "atan("), F("eˣ", "exp("), F("10ˣ", "10^"), F("x²", "^2"), F("x³", "^3"), F("xʸ", "^"), F("√", "sqrt("), F("∛", "cbrt("), F("x!", "!"), F("|x|", "abs("), F("π", "π"), F("e", "e"), F("1/x", "1/(")];
const PAD: Key[] = [{ l: "AC", act: "ac", kind: "op" }, { l: "⌫", act: "del", kind: "op" }, O("(", "("), O(")", ")"), K("7"), K("8"), K("9"), O("÷", "÷"), K("4"), K("5"), K("6"), O("×", "×"), K("1"), K("2"), K("3"), O("−", "-"), K("0"), K("."), O("%"), O("+"), { l: "Ans", act: "ans", kind: "op" }, O("mod", " mod "), { l: "=", act: "eq", kind: "eq" }];

export default function ScientificCalculator() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [src, setSrc] = useState("");
  const [angle, setAngle] = useState<Angle>("deg");
  const [ans, setAns] = useState(0);
  const [hist, setHist] = useState<{ e: string; r: string }[]>([]);
  const [shown, setShown] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);

  const norm = (s: string) => s.replace(/ mod /g, " % ");
  const fmt = (x: number) => (Number.isFinite(x) ? (Math.abs(x) >= 1e15 || (x !== 0 && Math.abs(x) < 1e-9) ? x.toExponential(10).replace(/\.?0+e/, "e") : x.toLocaleString(tr ? "tr-TR" : "en-US", { maximumFractionDigits: 12 })) : Number.isNaN(x) ? (tr ? "Tanımsız" : "Undefined") : x > 0 ? "∞" : "−∞");
  let preview = "";
  try { if (src.trim()) preview = fmt(evaluate(norm(src), angle, { ans })); } catch { preview = ""; }

  const run = () => {
    if (!src.trim()) return;
    try {
      const r = evaluate(norm(src), angle, { ans });
      setHist((h) => [{ e: src, r: fmt(r) }, ...h].slice(0, 30));
      if (Number.isFinite(r)) setAns(r);
      setShown(fmt(r));
      setSrc("");
    } catch { setShown(tr ? "Hatalı ifade" : "Invalid expression"); }
  };
  const press = (k: Key) => {
    setShown(null);
    if (k.act === "ac") setSrc("");
    else if (k.act === "del") setSrc((s) => s.slice(0, -1));
    else if (k.act === "eq") run();
    else if (k.act === "ans") setSrc((s) => s + "ans");
    else setSrc((s) => (shown !== null && !s && k.kind === "op" && k.ins !== "(" ? "ans" : s) + k.ins);
    input.current?.focus({ preventScroll: true });
  };
  const cls = (k: Key) => `rounded-[10px] border-[1.5px] border-ink py-3 font-medium transition-colors active:translate-y-px ${k.kind === "eq" ? "col-span-2 bg-[#FF5B1F] text-white" : k.kind === "op" ? "bg-chalk hover:bg-ink/10" : k.kind === "fn" ? "bg-paper text-sm hover:bg-ink/10" : "bg-paper text-lg hover:bg-ink/10"}`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
      <div className="space-y-3">
        <div className="rounded-[14px] border-[1.5px] border-ink bg-[#FCE3D6] p-4 text-end text-[#1A1915]">
          <input ref={input} value={src} onChange={(e) => { setShown(null); setSrc(e.currentTarget.value); }} onKeyDown={(e) => { if (e.key === "Enter" || e.key === "=") { e.preventDefault(); run(); } if (e.key === "Escape") setSrc(""); }} aria-label={tr ? "İfade" : "Expression"} placeholder="sin(30) + 2^3" className="w-full bg-transparent text-end font-mono text-xl outline-none placeholder:text-[#1A1915]/40" />
          <div className="font-display mt-1 min-h-12 text-4xl font-bold break-all tabular-nums" aria-live="polite">{shown ?? (preview ? <span className="opacity-50">{preview}</span> : "0")}</div>
        </div>
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex overflow-hidden rounded-full border-[1.5px] border-ink text-sm" role="group" aria-label={tr ? "Açı birimi" : "Angle unit"}>
            {(["deg", "rad"] as Angle[]).map((a) => <button key={a} type="button" aria-pressed={angle === a} onClick={() => setAngle(a)} className={`px-4 py-1.5 ${angle === a ? "bg-ink text-paper" : ""}`}>{a === "deg" ? (tr ? "Derece" : "Deg") : "Rad"}</button>)}
          </div>
          {shown && <CopyButton text={shown} />}
        </div>
        <div className="grid grid-cols-5 gap-1.5">{SCI.map((k) => <button key={k.l} type="button" onClick={() => press(k)} className={cls(k)}>{k.l}</button>)}</div>
        <div className="grid grid-cols-4 gap-1.5">{PAD.map((k) => <button key={k.l} type="button" onClick={() => press(k)} className={cls(k)}>{k.l}</button>)}</div>
      </div>
      <aside className="space-y-2">
        <div className="flex items-center justify-between"><h2 className="font-bold">{tr ? "Geçmiş" : "History"}</h2>{hist.length > 0 && <button type="button" onClick={() => setHist([])} className="text-graphite text-sm underline">{tr ? "Temizle" : "Clear"}</button>}</div>
        {hist.length === 0 ? <p className="text-graphite text-sm">{tr ? "Hesapların burada listelenir; birine tıklayınca ifade geri gelir." : "Your calculations appear here; click one to reuse the expression."}</p> : (
          <ul className="max-h-[480px] space-y-1 overflow-auto">
            {hist.map((h, i) => <li key={i}><button type="button" onClick={() => { setSrc(h.e); setShown(null); }} className="w-full rounded-[8px] px-2 py-1.5 text-end hover:bg-ink/5"><div className="text-graphite font-mono text-xs break-all">{h.e}</div><div className="font-mono font-semibold">{h.r}</div></button></li>)}
          </ul>
        )}
        <p className="text-graphite pt-2 text-xs">{tr ? "Klavyeyle de yazabilirsin: 2(3+4), sin30, 5!, √2, 15% , 2^10, ans. Enter hesaplar, Esc temizler." : "Type with your keyboard too: 2(3+4), sin30, 5!, √2, 15%, 2^10, ans. Enter evaluates, Esc clears."}</p>
      </aside>
    </div>
  );
}
