"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { Output, TextArea, TextInput } from "@/components/tool/Panels";
import { Toggle } from "@/components/tool/controls";

const TYPES: [string, string, string][] = [
  ["feat", "Yeni özellik", "A new feature"], ["fix", "Hata düzeltmesi", "A bug fix"], ["docs", "Yalnızca belgeler", "Documentation only"],
  ["style", "Biçim (anlamı değiştirmez)", "Formatting, no code meaning change"], ["refactor", "Yeniden yapılandırma", "Refactor without behaviour change"],
  ["perf", "Performans", "Performance improvement"], ["test", "Testler", "Tests"], ["build", "Derleme / bağımlılık", "Build system or dependencies"],
  ["ci", "CI yapılandırması", "CI configuration"], ["chore", "Bakım işleri", "Maintenance"], ["revert", "Geri alma", "Revert a commit"],
];

export default function ConventionalCommit() {
  const tr = useI18n().locale === "tr";
  const [type, setType] = useState("feat");
  const [scope, setScope] = useState("auth");
  const [subject, setSubject] = useState(tr ? "parola sıfırlama bağlantısı ekle" : "add password reset link");
  const [body, setBody] = useState("");
  const [breaking, setBreaking] = useState(false);
  const [breakingNote, setBreakingNote] = useState("");
  const [issues, setIssues] = useState("");
  const [emoji, setEmoji] = useState(false);
  const EMOJI: Record<string, string> = { feat: "✨", fix: "🐛", docs: "📝", style: "💄", refactor: "♻️", perf: "⚡️", test: "✅", build: "📦️", ci: "👷", chore: "🔧", revert: "⏪️" };

  const header = `${emoji ? EMOJI[type] + " " : ""}${type}${scope.trim() ? `(${scope.trim()})` : ""}${breaking ? "!" : ""}: ${subject.trim()}`;
  const footer = [breaking && breakingNote.trim() ? `BREAKING CHANGE: ${breakingNote.trim()}` : "", ...issues.split(/[\s,]+/).filter(Boolean).map((i) => `Closes #${i.replace(/^#/, "")}`)].filter(Boolean).join("\n");
  const msg = [header, body.trim(), footer].filter(Boolean).join("\n\n");
  const warn: string[] = [];
  if (header.length > 72) warn.push(tr ? `Başlık ${header.length} karakter; 72'nin altında tut.` : `Header is ${header.length} characters; keep it under 72.`);
  if (/\.$/.test(subject.trim())) warn.push(tr ? "Başlık nokta ile bitmemeli." : "Don't end the subject with a period.");
  if (/^[A-ZÇĞİÖŞÜ]/.test(subject.trim())) warn.push(tr ? "Başlık küçük harfle başlamalı." : "Start the subject in lowercase.");
  if (!subject.trim()) warn.push(tr ? "Kısa bir açıklama yaz." : "Write a short description.");

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <fieldset>
          <legend className="mb-1 text-sm font-medium">{tr ? "Tür" : "Type"}</legend>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {TYPES.map(([t, a, b]) => (
              <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={`rounded-[10px] border-[1.5px] border-ink px-3 py-1.5 text-start text-sm ${type === t ? "bg-ink text-paper" : ""}`}>
                <span className="font-mono font-semibold">{t}</span> · {tr ? a : b}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="grid grid-cols-[1fr_2fr] gap-3">
          <TextInput label={tr ? "Kapsam (isteğe bağlı)" : "Scope (optional)"} value={scope} onChange={setScope} />
          <TextInput label={tr ? "Kısa açıklama" : "Description"} value={subject} onChange={setSubject} mono={false} />
        </div>
        <TextArea label={tr ? "Ayrıntı (isteğe bağlı)" : "Body (optional)"} value={body} onChange={setBody} rows={4} mono={false} />
        <Toggle label={tr ? "Geriye uyumsuz değişiklik (!)" : "Breaking change (!)"} checked={breaking} onChange={setBreaking} />
        {breaking && <TextInput label={tr ? "Neyin bozulduğunu açıkla" : "Describe what breaks"} value={breakingNote} onChange={setBreakingNote} mono={false} />}
        <TextInput label={tr ? "Kapatılan kayıtlar (12, 34)" : "Closes issues (12, 34)"} value={issues} onChange={setIssues} />
        <Toggle label="Gitmoji" checked={emoji} onChange={setEmoji} />
      </div>
      <div className="space-y-3">
        <Output label={tr ? "Commit mesajı" : "Commit message"} value={msg} rows={10} />
        <Output label={tr ? "Komut" : "Command"} value={`git commit${msg.split("\n\n").map((p) => ` -m ${JSON.stringify(p)}`).join("")}`} rows={3} />
        {warn.length > 0 && <ul className="text-graphite list-disc ps-5 text-sm">{warn.map((w) => <li key={w}>{w}</li>)}</ul>}
      </div>
    </div>
  );
}
