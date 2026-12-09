"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, ColorField, Slider, Toggle } from "@/components/tool/controls";
import { effect, effectDefaults, type EffectId } from "./effects";

const copy = { tr: { effect: "Efekt" }, en: { effect: "Effect" } };

/** UI for effect tools: an effect picker (when there are several) and that effect's own controls. */
export function EffectTool({ toolId, effects }: { toolId: string; effects: EffectId[] }) {
  const { locale } = useI18n();
  const [o, setO] = useState(() => effectDefaults(effects));
  const id = o.effect as EffectId;
  const set = (key: string) => (v: number | string | boolean) => setO((p) => ({ ...p, [key]: v }));

  return (
    <FileTool
      toolId={toolId}
      options={o}
      controls={
        <>
          {effects.length > 1 && (
            <Choice label={copy[locale].effect} value={id} onChange={set("effect")} options={effects.map((e) => ({ value: e, label: effect(e).name[locale] }))} />
          )}
          {effect(id).params.map((p) => {
            const key = `${id}.${p.key}`;
            const label = p.label[locale];
            if (p.kind === "range")
              return <Slider key={key} label={label} value={Number(o[key])} min={p.min} max={p.max} step={p.step} display={(v) => `${v}${p.unit ?? ""}`} onChange={set(key)} />;
            if (p.kind === "color") return <ColorField key={key} label={label} value={String(o[key])} onChange={set(key)} />;
            if (p.kind === "toggle") return <Toggle key={key} label={label} checked={Boolean(o[key])} onChange={set(key)} />;
            return <Choice key={key} label={label} value={String(o[key])} onChange={set(key)} options={p.options.map((x) => ({ value: x.value, label: x.label[locale] }))} />;
          })}
        </>
      }
    />
  );
}
