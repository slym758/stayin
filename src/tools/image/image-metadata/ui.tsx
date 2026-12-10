"use client";

import { useEffect, useState } from "react";
import exifr from "exifr";
import { useI18n } from "@/i18n/client";
import { downloadFile, formatBytes, renameFor } from "@/core/files";
import { Button } from "@/components/ui/Button";
import type { ToolUiProps } from "@/components/tool/types";
import { Panel, ToolLayout, ToolLink, useBlobUrl, useImages } from "../_lib/ImageInput";

const copy = {
  tr: {
    reading: "Okunuyor…", none: "Bu dosyada EXIF ya da konum bilgisi yok. Ekran görüntüleri ve sosyal medyadan indirilen resimlerde genellikle silinmiş olur.",
    file: "Dosya", camera: "Kamera", shot: "Çekim", place: "Konum", all: "Bütün alanlar", json: "JSON indir",
    name: "Ad", size: "Boyut", type: "Tür", dims: "Ölçü", modified: "Değiştirilme", make: "Marka", model: "Model", lens: "Lens", software: "Yazılım",
    date: "Çekim tarihi", exposure: "Pozlama", aperture: "Diyafram", iso: "ISO", focal: "Odak uzaklığı", flash: "Flaş", lat: "Enlem", lon: "Boylam", alt: "Yükseklik",
    gpsWarn: "Bu fotoğraf çekildiği yerin konumunu içeriyor. Paylaşmadan önce silmek için:", remover: "Resimden konum ve EXIF sil",
    map: "Haritada aç",
  },
  en: {
    reading: "Reading…", none: "This file has no EXIF or location data. Screenshots and images saved from social media usually have it stripped.",
    file: "File", camera: "Camera", shot: "Shot", place: "Location", all: "All fields", json: "Download JSON",
    name: "Name", size: "Size", type: "Type", dims: "Dimensions", modified: "Modified", make: "Make", model: "Model", lens: "Lens", software: "Software",
    date: "Taken", exposure: "Exposure", aperture: "Aperture", iso: "ISO", focal: "Focal length", flash: "Flash", lat: "Latitude", lon: "Longitude", alt: "Altitude",
    gpsWarn: "This photo contains the location where it was taken. To remove it before sharing:", remover: "Remove image metadata",
    map: "Open in maps",
  },
};

type Meta = Record<string, unknown>;

function show(v: unknown, locale: string): string {
  if (v instanceof Date) return v.toLocaleString(locale);
  if (v instanceof Uint8Array || ArrayBuffer.isView(v)) return `(${(v as Uint8Array).length} bytes)`;
  if (Array.isArray(v)) return v.map((x) => show(x, locale)).join(", ");
  if (v && typeof v === "object") return JSON.stringify(v);
  return String(v);
}

function Rows({ rows }: { rows: [string, string | undefined][] }) {
  const shown = rows.filter((r): r is [string, string] => r[1] !== undefined && r[1] !== "");
  if (!shown.length) return null;
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
      {shown.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="text-graphite">{k}</dt>
          <dd className="font-mono break-all">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function ImageMetadata({ toolId }: ToolUiProps) {
  const { locale } = useI18n();
  const c = copy[locale];
  const { files, setFiles, picker } = useImages(toolId, false, ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif", "image/tiff", "image/avif"]);
  const file = files[0];
  const url = useBlobUrl(file);
  const [state, setState] = useState<{ file: File; meta: Meta | null; w: number; h: number } | null>(null);

  useEffect(() => {
    if (!file) return;
    let live = true;
    (async () => {
      const meta = ((await exifr.parse(file, { tiff: true, exif: true, gps: true, iptc: true, xmp: true, icc: false, interop: false, translateValues: true, reviveValues: true }).catch(() => null)) ?? null) as Meta | null;
      let w = 0;
      let h = 0;
      try {
        const b = await createImageBitmap(file);
        [w, h] = [b.width, b.height];
        b.close();
      } catch {
        /* HEIC and TIFF can't be decoded by most browsers; metadata still works */
      }
      if (live) setState({ file, meta, w, h });
    })();
    return () => {
      live = false;
    };
  }, [file]);

  if (!file) return picker;
  const ready = state?.file === file;
  const m = (ready && state.meta) || {};
  const n = (k: string) => (m[k] === undefined ? undefined : show(m[k], locale));
  const lat = typeof m.latitude === "number" ? m.latitude : undefined;
  const lon = typeof m.longitude === "number" ? m.longitude : undefined;
  const exp = typeof m.ExposureTime === "number" ? (m.ExposureTime < 1 ? `1/${Math.round(1 / m.ExposureTime)} s` : `${m.ExposureTime} s`) : undefined;

  return (
    <ToolLayout onReset={() => setFiles([])} aside={ready && state.meta ? <Button className="w-full" variant="primary" onClick={() => downloadFile(new Blob([JSON.stringify(state.meta, null, 2)], { type: "application/json" }), renameFor(file.name, "application/json", "-metadata"))}>{c.json}</Button> : null}>
      {url && (
        // eslint-disable-next-line @next/next/no-img-element -- local blob preview
        <img src={url} alt="" className="mx-auto max-h-72 rounded-[10px] border-[1.5px] border-ink" />
      )}
      {!ready ? (
        <p aria-live="polite">{c.reading}</p>
      ) : (
        <>
          {lat !== undefined && lon !== undefined && (
            <p role="status" className="rounded-[12px] border-[1.5px] border-ink bg-[#F5B7A5] p-4 text-sm text-[#1A1915]">
              {c.gpsWarn} <ToolLink id="remove-image-metadata">{c.remover}</ToolLink>
            </p>
          )}
          <Panel title={c.file}>
            <Rows rows={[[c.name, file.name], [c.size, formatBytes(file.size, locale)], [c.type, file.type || "?"], [c.dims, state.w ? `${state.w} × ${state.h} px` : undefined], [c.modified, new Date(file.lastModified).toLocaleString(locale)]]} />
          </Panel>
          {!state.meta ? (
            <p className="text-graphite">{c.none}</p>
          ) : (
            <>
              <Panel title={c.camera}>
                <Rows rows={[[c.make, n("Make")], [c.model, n("Model")], [c.lens, n("LensModel")], [c.software, n("Software")]]} />
              </Panel>
              <Panel title={c.shot}>
                <Rows rows={[[c.date, n("DateTimeOriginal") ?? n("CreateDate")], [c.exposure, exp], [c.aperture, typeof m.FNumber === "number" ? `f/${m.FNumber}` : undefined], [c.iso, n("ISO")], [c.focal, typeof m.FocalLength === "number" ? `${m.FocalLength} mm` : undefined], [c.flash, n("Flash")]]} />
              </Panel>
              {lat !== undefined && lon !== undefined && (
                <Panel title={c.place}>
                  <Rows rows={[[c.lat, lat.toFixed(6)], [c.lon, lon.toFixed(6)], [c.alt, typeof m.GPSAltitude === "number" ? `${Math.round(m.GPSAltitude)} m` : undefined]]} />
                  <a className="mt-3 inline-block text-sm font-medium underline underline-offset-4" target="_blank" rel="noreferrer noopener" href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}`}>
                    {c.map} ↗
                  </a>
                </Panel>
              )}
              <details className="rounded-[12px] border-[1.5px] border-ink bg-chalk p-4">
                <summary className="cursor-pointer font-semibold">{c.all} ({Object.keys(m).length})</summary>
                <div className="mt-3">
                  <Rows rows={Object.entries(m).map(([k, v]) => [k, show(v, locale)])} />
                </div>
              </details>
            </>
          )}
        </>
      )}
    </ToolLayout>
  );
}
