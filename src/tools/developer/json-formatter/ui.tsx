"use client";

import { useEffect, useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { Choice } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { Dropzone } from "@/components/tool/Dropzone";
import { downloadFile } from "@/core/files";
import { takeHandoff } from "@/core/handoff";
import type { ToolUiProps } from "@/components/tool/types";
import { formatJson, type Indent } from "./run";

const copy = {
  tr: { input: "JSON", output: "Sonuç", indent: "Girinti", minify: "Tek satır", sort: "Anahtarları sırala", copy: "Kopyala", copied: "Kopyalandı", download: "İndir", valid: "Geçerli JSON", sample: '{"ad":"Stayin","araclar":["resim","pdf"],"cevrimdisi":true}' },
  en: { input: "JSON", output: "Result", indent: "Indent", minify: "One line", sort: "Sort keys", copy: "Copy", copied: "Copied", download: "Download", valid: "Valid JSON", sample: '{"name":"Stayin","tools":["image","pdf"],"offline":true}' },
};

export default function JsonFormatter({ toolId }: ToolUiProps) {
  const { locale } = useI18n();
  const c = copy[locale];
  const [text, setText] = useState(c.sample);
  const [indent, setIndent] = useState<Indent>(2);
  const [sortKeys, setSortKeys] = useState(false);
  const [copied, setCopied] = useState(false);

  // Files sent here from another tool arrive once, on first render.
  const [handoff] = useState(() => takeHandoff(toolId));
  useEffect(() => {
    if (handoff?.[0]) void handoff[0].text().then(setText);
  }, [handoff]);

  const result = useMemo(() => {
    try {
      return { ok: true as const, text: formatJson(text, indent, sortKeys) };
    } catch (e) {
      return { ok: false as const, text: e instanceof Error ? e.message : String(e) };
    }
  }, [text, indent, sortKeys]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <Choice
          label={c.indent}
          value={indent}
          onChange={setIndent}
          options={[
            { value: 2, label: "2" },
            { value: 4, label: "4" },
            { value: "tab", label: "Tab" },
            { value: 0, label: c.minify },
          ]}
        />
        <label className="flex min-h-9 items-center gap-2 text-sm font-medium">
          <input type="checkbox" className="accent-orange size-4" checked={sortKeys} onChange={(e) => setSortKeys(e.currentTarget.checked)} />
          {c.sort}
        </label>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label htmlFor="json-in" className="mb-1 block text-sm font-medium">{c.input}</label>
          <textarea
            id="json-in"
            spellCheck={false}
            value={text}
            onChange={(e) => setText(e.currentTarget.value)}
            className="h-80 w-full resize-y rounded-[12px] border-[1.5px] border-ink bg-paper p-3 font-mono text-sm"
          />
          <div className="mt-2">
            <Dropzone compact accepts={["application/json", "text/plain"]} onFiles={(f) => void f[0].text().then(setText)} />
          </div>
        </div>
        <div>
          <div className="mb-1 flex items-center justify-between text-sm">
            <span className="font-medium">{c.output}</span>
            <span className={result.ok ? "text-ok" : "text-danger"} role="status">{result.ok ? c.valid : ""}</span>
          </div>
          <pre className={`h-80 overflow-auto rounded-[12px] border-[1.5px] p-3 font-mono text-sm whitespace-pre-wrap ${result.ok ? "border-ink bg-chalk" : "border-danger text-danger bg-chalk"}`}>
            {result.text}
          </pre>
          <div className="mt-2 flex gap-2">
            <Button
              disabled={!result.ok}
              onClick={() => {
                void navigator.clipboard.writeText(result.text).then(() => {
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1500);
                });
              }}
            >
              {copied ? c.copied : c.copy}
            </Button>
            <Button disabled={!result.ok} onClick={() => downloadFile(new Blob([result.text], { type: "application/json" }), "data.json")}>
              {c.download}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
