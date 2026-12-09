"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/i18n/client";
import { TextTool } from "@/components/tool/TextTool";
import { Choice, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import { decodeBase64, encodeBase64 } from "./codec";

const copy = {
  tr: { mode: "İşlem", encode: "Kodla", decode: "Çöz", url: "URL güvenli", invalid: "Geçerli bir Base64 değil", sample: "Merhaba, Stayin! 🙂" },
  en: { mode: "Action", encode: "Encode", decode: "Decode", url: "URL-safe", invalid: "Not valid Base64", sample: "Hello, Stayin! 🙂" },
};

export default function Base64Tool({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [url, setUrl] = useState(false);
  const transform = useCallback(
    (t: string) => {
      if (mode === "encode") return encodeBase64(t, url);
      try {
        return decodeBase64(t);
      } catch {
        throw new Error(c.invalid);
      }
    },
    [mode, url, c.invalid],
  );
  return (
    <TextTool
      toolId={toolId}
      sample={c.sample}
      transform={transform}
      controls={
        <>
          <Choice label={c.mode} value={mode} onChange={setMode} options={[{ value: "encode", label: c.encode }, { value: "decode", label: c.decode }]} />
          {mode === "encode" && <Toggle label={c.url} checked={url} onChange={setUrl} />}
        </>
      }
    />
  );
}
