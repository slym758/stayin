"use client";

import { useEffect, useId, useState } from "react";
import { Check, X } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { formatBytes } from "@/core/files";
import { Choice, TextField } from "@/components/tool/controls";
import { Dropzone } from "@/components/tool/Dropzone";
import { CopyButton } from "@/components/ui/CopyButton";
import { ALGORITHMS, hashAll, type Algorithm } from "./hash";

const copy = {
  tr: { source: "Kaynak", text: "Metin", file: "Dosya", input: "Metin", compare: "Karşılaştır", compareHint: "Beklenen özeti yapıştır", match: "Eşleşiyor", noMatch: "Hiçbiriyle eşleşmiyor", working: "Hesaplanıyor…", other: "Başka dosya" },
  en: { source: "Source", text: "Text", file: "File", input: "Text", compare: "Compare", compareHint: "Paste the expected checksum", match: "Matches", noMatch: "Matches none", working: "Calculating…", other: "Another file" },
};

export default function HashGenerator() {
  const { locale } = useI18n();
  const c = copy[locale];
  const id = useId();
  const [source, setSource] = useState<"text" | "file">("text");
  const [text, setText] = useState("Stayin");
  const [file, setFile] = useState<File | null>(null);
  const [hashes, setHashes] = useState<Record<Algorithm, string> | null>(null);
  const [expected, setExpected] = useState("");

  useEffect(() => {
    let live = true;
    const input = source === "text" ? Promise.resolve(new TextEncoder().encode(text)) : file ? file.arrayBuffer() : null;
    if (!input) return;
    void input.then(hashAll).then((h) => live && setHashes(h));
    return () => {
      live = false;
    };
  }, [source, text, file]);

  const want = expected.trim().toLowerCase();
  const matched = want ? ALGORITHMS.find((a) => hashes?.[a] === want) : undefined;
  const ready = source === "text" || file;

  return (
    <div className="space-y-4">
      <Choice label={c.source} value={source} onChange={setSource} options={[{ value: "text", label: c.text }, { value: "file", label: c.file }]} />
      {source === "text" ? (
        <div>
          <label htmlFor={id} className="mb-1 block text-sm font-medium">{c.input}</label>
          <textarea id={id} value={text} onChange={(e) => setText(e.currentTarget.value)} className="bg-paper border-ink h-32 w-full resize-y rounded-[12px] border-[1.5px] p-3 font-mono text-sm" />
        </div>
      ) : file ? (
        <p className="text-sm">
          <span className="font-medium">{file.name}</span> · {formatBytes(file.size, locale)} ·{" "}
          <button type="button" className="underline underline-offset-4" onClick={() => setFile(null)}>{c.other}</button>
        </p>
      ) : (
        <Dropzone accepts={["*/*"]} onFiles={(f) => { setHashes(null); setFile(f[0]); }} />
      )}
      {ready && (
        <>
          <ul className="space-y-2">
            {ALGORITHMS.map((a) => (
              <li key={a} className={`bg-chalk flex items-center gap-3 rounded-[12px] border-[1.5px] p-3 ${matched === a ? "border-ok" : "border-ink"}`}>
                <span className="w-20 shrink-0 text-sm font-semibold">{a}</span>
                <code className="min-w-0 flex-1 font-mono text-sm break-all">{hashes ? hashes[a] : c.working}</code>
                <CopyButton text={hashes?.[a] ?? ""} />
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-end gap-3">
            <div className="flex-1"><TextField label={c.compare} placeholder={c.compareHint} mono value={expected} onChange={setExpected} /></div>
            {want && (
              <p className={`flex min-h-10 items-center gap-1 text-sm font-medium ${matched ? "text-ok" : "text-danger"}`}>
                {matched ? <Check size={16} aria-hidden="true" /> : <X size={16} aria-hidden="true" />}
                {matched ? `${c.match} (${matched})` : c.noMatch}
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
