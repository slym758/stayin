"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { Box, ResultRows } from "@/components/tool/Panels";

const ROWS: string[][] = [
  ["Escape", "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12"],
  ["Backquote", "Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9", "Digit0", "Minus", "Equal", "Backspace"],
  ["Tab", "KeyQ", "KeyW", "KeyE", "KeyR", "KeyT", "KeyY", "KeyU", "KeyI", "KeyO", "KeyP", "BracketLeft", "BracketRight", "Backslash"],
  ["CapsLock", "KeyA", "KeyS", "KeyD", "KeyF", "KeyG", "KeyH", "KeyJ", "KeyK", "KeyL", "Semicolon", "Quote", "Enter"],
  ["ShiftLeft", "IntlBackslash", "KeyZ", "KeyX", "KeyC", "KeyV", "KeyB", "KeyN", "KeyM", "Comma", "Period", "Slash", "ShiftRight"],
  ["ControlLeft", "MetaLeft", "AltLeft", "Space", "AltRight", "MetaRight", "ContextMenu", "ControlRight", "ArrowLeft", "ArrowUp", "ArrowDown", "ArrowRight"],
];
const WIDE: Record<string, string> = { Backspace: "w-24", Tab: "w-16", CapsLock: "w-20", Enter: "w-24", ShiftLeft: "w-24", ShiftRight: "w-28", Space: "w-64", Backslash: "w-14" };
const LABEL: Record<string, string> = { Backquote: "`", Minus: "-", Equal: "=", BracketLeft: "[", BracketRight: "]", Backslash: "\\", Semicolon: ";", Quote: "'", Comma: ",", Period: ".", Slash: "/", IntlBackslash: "<>", Escape: "Esc", Backspace: "⌫", Enter: "Enter", CapsLock: "Caps", ContextMenu: "Menu", ArrowLeft: "←", ArrowUp: "↑", ArrowDown: "↓", ArrowRight: "→" };
const short = (code: string) => LABEL[code] ?? code.replace(/^Key|^Digit/, "").replace("Left", " L").replace("Right", " R").replace("Control", "Ctrl");

export default function KeyboardTester() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [down, setDown] = useState<Set<string>>(new Set());
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const [last, setLast] = useState<KeyboardEvent | null>(null);
  const [log, setLog] = useState<string[]>([]);

  useEffect(() => {
    const kd = (e: KeyboardEvent) => {
      if (!(e.ctrlKey && (e.key === "r" || e.key === "R")) && e.key !== "F5" && e.key !== "F12") e.preventDefault();
      setDown((s) => new Set(s).add(e.code));
      setSeen((s) => new Set(s).add(e.code));
      setLast(e);
      setLog((l) => [`${e.repeat ? "↻ " : ""}${e.key === " " ? "Space" : e.key} (${e.code})`, ...l].slice(0, 30));
    };
    const ku = (e: KeyboardEvent) => setDown((s) => { const n = new Set(s); n.delete(e.code); return n; });
    const blur = () => setDown(new Set());
    window.addEventListener("keydown", kd);
    window.addEventListener("keyup", ku);
    window.addEventListener("blur", blur);
    return () => { window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); window.removeEventListener("blur", blur); };
  }, []);

  const total = ROWS.flat().length;
  const tested = ROWS.flat().filter((c) => seen.has(c)).length;
  return (
    <div className="space-y-4">
      <p className="text-graphite text-sm">{tr ? "Tuşlara bas: basılı olanlar turuncu, test edilmiş olanlar yeşil görünür. Aynı anda kaç tuşun algılandığı (ghosting) da görülür." : "Press keys: held keys turn orange, tested keys green. You can also see how many keys register at once (ghosting)."}</p>
      <div className="overflow-x-auto rounded-[12px] border-[1.5px] border-ink bg-chalk p-3">
        <div className="inline-block min-w-max space-y-1.5">
          {ROWS.map((row, i) => (
            <div key={i} className="flex gap-1.5">
              {row.map((code) => (
                <div key={code} className={`flex h-11 items-center justify-center rounded-[8px] border-[1.5px] border-ink px-1 font-mono text-xs transition-colors ${WIDE[code] ?? "w-11"} ${down.has(code) ? "bg-[#FF5B1F] text-white" : seen.has(code) ? "bg-[#aee0c8] text-[#1A1915]" : "bg-paper"}`}>{short(code)}</div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-4 text-sm">
        <span>{tr ? `Test edilen: ${tested}/${total}` : `Tested: ${tested}/${total}`}</span>
        <span>{tr ? `Şu an basılı: ${down.size}` : `Held now: ${down.size}`}</span>
        <button type="button" onClick={() => { setSeen(new Set()); setLog([]); setLast(null); }} className="rounded-full border-[1.5px] border-ink px-3 py-1">{tr ? "Sıfırla" : "Reset"}</button>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Box title={tr ? "Son tuş" : "Last key"}>
          {last ? (
            <ResultRows rows={[
              ["key", last.key === " " ? '" "' : last.key],
              ["code", last.code],
              ["keyCode / which", String(last.keyCode)],
              ["location", ["standard", "left", "right", "numpad"][last.location] ?? String(last.location)],
              [tr ? "Değiştiriciler" : "Modifiers", ["ctrlKey", "shiftKey", "altKey", "metaKey"].filter((m) => last[m as "ctrlKey"]).join(" + ") || "—"],
              ["repeat", String(last.repeat)],
            ]} />
          ) : <p className="text-graphite text-sm">{tr ? "Bir tuşa bas…" : "Press a key…"}</p>}
        </Box>
        <Box title={tr ? "Geçmiş" : "History"}>
          <ol className="max-h-64 overflow-auto font-mono text-sm">{log.map((l, i) => <li key={i}>{l}</li>)}</ol>
        </Box>
      </div>
    </div>
  );
}
