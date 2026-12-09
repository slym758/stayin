"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, ColorField, Slider, TextField, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import { BACKDROPS, type Backdrop, type Frame, type MockupOptions, type Theme } from "../_lib/mockup";

const copy = {
  tr: {
    frame: "Çerçeve", none: "Yok", browser: "Tarayıcı", macos: "macOS penceresi", windows: "Windows penceresi", phone: "Telefon", laptop: "Dizüstü",
    theme: "Tema", light: "Açık", dark: "Koyu", url: "Adres çubuğu", title: "Pencere başlığı",
    backdrop: "Arka plan", transparent: "Saydam", custom: "Özel renk", color: "Renk", padding: "Kenar boşluğu", shadow: "Gölge", radius: "Köşe yuvarlaklığı", off: "Yok",
    sunset: "Gün batımı", lavender: "Lavanta", mint: "Nane", rose: "Gül", ocean: "Okyanus", night: "Gece", paper: "Kâğıt",
  },
  en: {
    frame: "Frame", none: "None", browser: "Browser", macos: "macOS window", windows: "Windows window", phone: "Phone", laptop: "Laptop",
    theme: "Theme", light: "Light", dark: "Dark", url: "Address bar", title: "Window title",
    backdrop: "Background", transparent: "Transparent", custom: "Custom colour", color: "Colour", padding: "Padding", shadow: "Shadow", radius: "Corner radius", off: "None",
    sunset: "Sunset", lavender: "Lavender", mint: "Mint", rose: "Rose", ocean: "Ocean", night: "Night", paper: "Paper",
  },
};

export default function ScreenshotStudio({ toolId, initial = "none" }: ToolUiProps & { initial?: Frame }) {
  const c = copy[useI18n().locale];
  const [o, setO] = useState<MockupOptions>({ frame: initial, theme: "light", url: "stayin.app", title: "Stayin", backdrop: "lavender", custom: "#C7BFF3", padding: 8, shadow: true, radius: initial === "none" ? 2 : 1.2 });
  const set = <K extends keyof MockupOptions>(k: K) => (v: MockupOptions[K]) => setO((p) => ({ ...p, [k]: v }));
  const windowed = o.frame === "browser" || o.frame === "macos" || o.frame === "windows";
  return (
    <FileTool
      toolId={toolId}
      options={{ ...o }}
      controls={
        <>
          <Choice<Frame> label={c.frame} value={o.frame} onChange={set("frame")} options={(["none", "browser", "macos", "windows", "phone", "laptop"] as const).map((v) => ({ value: v, label: c[v] }))} />
          {o.frame !== "none" && <Choice<Theme> label={c.theme} value={o.theme} onChange={set("theme")} options={(["light", "dark"] as const).map((v) => ({ value: v, label: c[v] }))} />}
          {o.frame === "browser" && <TextField label={c.url} value={o.url} mono onChange={set("url")} />}
          {(o.frame === "macos" || o.frame === "windows") && <TextField label={c.title} value={o.title} onChange={set("title")} />}
          <Choice<Backdrop>
            label={c.backdrop}
            value={o.backdrop}
            onChange={set("backdrop")}
            options={[...(Object.keys(BACKDROPS) as (keyof typeof BACKDROPS)[]), "transparent" as const, "custom" as const].map((v) => ({ value: v, label: c[v] }))}
          />
          {o.backdrop === "custom" && <ColorField label={c.color} value={o.custom} onChange={set("custom")} />}
          <Slider label={c.padding} value={o.padding} min={0} max={25} display={(v) => (v ? `%${v}` : c.off)} onChange={set("padding")} />
          <Toggle label={c.shadow} checked={o.shadow} onChange={set("shadow")} />
          {(o.frame === "none" || windowed) && <Slider label={c.radius} value={o.radius} min={0} max={6} step={0.2} display={(v) => (v ? `%${v}` : c.off)} onChange={set("radius")} />}
        </>
      }
    />
  );
}
