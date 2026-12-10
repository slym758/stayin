"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { downloadFile, formatBytes } from "@/core/files";
import { Button } from "@/components/ui/Button";
import type { ToolUiProps } from "@/components/tool/types";
import { aspectLabel } from "../_lib/analyze";
import { Panel, ToolLayout, useImages } from "../_lib/ImageInput";

const copy = {
  tr: { name: "Dosya", dims: "Ölçü", ratio: "Oran", mp: "Megapiksel", size: "Boyut", orient: "Yön", portrait: "Dikey", landscape: "Yatay", square: "Kare", csv: "CSV indir", total: "resim", fail: "açılamadı" },
  en: { name: "File", dims: "Dimensions", ratio: "Ratio", mp: "Megapixels", size: "Size", orient: "Orientation", portrait: "Portrait", landscape: "Landscape", square: "Square", csv: "Download CSV", total: "images", fail: "could not be opened" },
};

interface Row {
  name: string;
  size: number;
  w: number;
  h: number;
}

export default function ImageDimensions({ toolId }: ToolUiProps) {
  const { locale } = useI18n();
  const c = copy[locale];
  const { files, setFiles, picker } = useImages(toolId, true);
  const [rows, setRows] = useState<{ files: File[]; list: Row[] } | null>(null);

  useEffect(() => {
    if (!files.length) return;
    let live = true;
    Promise.all(
      files.map(async (f) => {
        try {
          const b = await createImageBitmap(f);
          const r = { name: f.name, size: f.size, w: b.width, h: b.height };
          b.close();
          return r;
        } catch {
          return { name: f.name, size: f.size, w: 0, h: 0 };
        }
      }),
    ).then((list) => live && setRows({ files, list }));
    return () => {
      live = false;
    };
  }, [files]);

  if (!files.length) return picker;
  const list = rows?.files === files ? rows.list : [];
  const orient = (r: Row) => (r.w === r.h ? c.square : r.w > r.h ? c.landscape : c.portrait);
  const csv = () =>
    [["file", "width", "height", "ratio", "megapixels", "bytes"].join(","), ...list.map((r) => [JSON.stringify(r.name), r.w, r.h, r.w ? aspectLabel(r.w, r.h) : "", ((r.w * r.h) / 1e6).toFixed(2), r.size].join(","))].join("\n");

  return (
    <ToolLayout onReset={() => setFiles([])} aside={<Button className="w-full" variant="primary" disabled={!list.length} onClick={() => downloadFile(new Blob([csv()], { type: "text/csv" }), "image-sizes.csv")}>{c.csv}</Button>}>
      <Panel title={`${list.length} ${c.total}`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-graphite">
              <tr>{[c.name, c.dims, c.ratio, c.orient, c.mp, c.size].map((h) => <th key={h} className="border-b-[1.5px] border-ink py-2 pr-4 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {list.map((r, i) => (
                <tr key={i} className="border-line border-b">
                  <td className="max-w-56 truncate py-2 pr-4">{r.name}</td>
                  {r.w ? (
                    <>
                      <td className="py-2 pr-4 font-mono">{r.w} × {r.h}</td>
                      <td className="py-2 pr-4 font-mono">{aspectLabel(r.w, r.h)}</td>
                      <td className="py-2 pr-4">{orient(r)}</td>
                      <td className="py-2 pr-4 font-mono">{((r.w * r.h) / 1e6).toFixed(1)}</td>
                    </>
                  ) : (
                    <td colSpan={4} className="text-danger py-2 pr-4">{c.fail}</td>
                  )}
                  <td className="py-2 pr-4 font-mono">{formatBytes(r.size, locale)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </ToolLayout>
  );
}
