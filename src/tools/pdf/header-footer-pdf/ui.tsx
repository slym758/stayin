"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Slider, TextField, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import mod, { type Opts } from "./run";

const copy = {
  tr: { head: "Üst bilgi", foot: "Alt bilgi", l: "Sol", c: "Orta", r: "Sağ", hint: "{n} sayfa, {total} toplam, {date} tarih, {file} dosya adı", size: "Yazı boyutu", skip: "Kapak sayfasına ekleme", date: "Tarih (boş: bugün)" },
  en: { head: "Header", foot: "Footer", l: "Left", c: "Centre", r: "Right", hint: "{n} page, {total} count, {date} date, {file} file name", size: "Text size", skip: "Skip the cover page", date: "Date (empty: today)" },
};

export default function Ui({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [o, setO] = useState<Opts>(mod.defaults);
  const set = <K extends keyof Opts>(k: K) => (v: Opts[K]) => setO((p) => ({ ...p, [k]: v }));
  return (
    <FileTool
      toolId={toolId}
      options={{ ...o }}
      controls={
        <>
          <p className="text-sm font-bold">{c.head}</p>
          <TextField label={c.l} mono value={o.tl} onChange={set("tl")} />
          <TextField label={c.c} mono value={o.tc} onChange={set("tc")} />
          <TextField label={c.r} mono value={o.tr} onChange={set("tr")} />
          <p className="text-sm font-bold">{c.foot}</p>
          <TextField label={c.l} mono value={o.bl} onChange={set("bl")} />
          <TextField label={c.c} mono value={o.bc} onChange={set("bc")} />
          <TextField label={c.r} mono value={o.br} hint={c.hint} onChange={set("br")} />
          <TextField label={c.date} placeholder="11.12.2026" value={o.date} onChange={set("date")} />
          <Slider label={c.size} value={o.size} min={6} max={18} display={(v) => `${v} pt`} onChange={set("size")} />
          <Toggle label={c.skip} checked={o.skipFirst} onChange={set("skipFirst")} />
        </>
      }
    />
  );
}
