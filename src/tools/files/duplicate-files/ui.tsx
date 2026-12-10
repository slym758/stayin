"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { formatBytes } from "@/core/files";
import { Dropzone } from "@/components/tool/Dropzone";
import { Box, Stats } from "@/components/tool/Panels";
import { Button } from "@/components/ui/Button";
import { digestHex } from "@/tools/security/hash-generator/hash";

const copy = {
  tr: { files: "Dosya", groups: "Kopya grubu", waste: "Boşa giden alan", none: "Aynı içerikli dosya yok.", group: "{n} aynı dosya · {size}", working: "İnceleniyor… {p}", other: "Baştan başla", folder: "Klasör seç", note: "Dosyalar içeriklerine (SHA-256) göre karşılaştırılır; adları farklı olsa da yakalanır. Hiçbir dosya silinmez ya da yüklenmez." },
  en: { files: "Files", groups: "Duplicate groups", waste: "Wasted space", none: "No files with identical content.", group: "{n} identical files · {size}", working: "Checking… {p}", other: "Start over", folder: "Choose folder", note: "Files are compared by content (SHA-256), so renamed copies are caught too. Nothing is deleted or uploaded." },
};

export default function DuplicateFiles() {
  const { locale } = useI18n();
  const c = copy[locale];
  const [files, setFiles] = useState<File[]>([]);
  const [state, setState] = useState<{ for: File[]; groups?: File[][]; progress?: string } | null>(null);
  useEffect(() => {
    if (!files.length) return;
    let live = true;
    (async () => {
      // Only files sharing a size can be identical; hash just those.
      const bySize = new Map<number, File[]>();
      for (const f of files) bySize.set(f.size, [...(bySize.get(f.size) ?? []), f]);
      const cands = [...bySize.values()].filter((g) => g.length > 1).flat();
      const byHash = new Map<string, File[]>();
      for (const [i, f] of cands.entries()) {
        if (!live) return;
        const h = await digestHex(await f.arrayBuffer(), "SHA-256");
        byHash.set(h, [...(byHash.get(h) ?? []), f]);
        setState({ for: files, progress: `${i + 1}/${cands.length}` });
      }
      if (live) setState({ for: files, groups: [...byHash.values()].filter((g) => g.length > 1).sort((a, b) => b[0].size * b.length - a[0].size * a.length) });
    })();
    return () => { live = false; };
  }, [files]);
  if (!files.length) return (
    <div className="space-y-3">
      <Dropzone accepts={["*/*"]} multiple onFiles={setFiles} />
      <label className="hover:bg-hover inline-flex min-h-10 cursor-pointer items-center rounded-[10px] border-[1.5px] border-ink px-4 text-sm font-medium">
        {c.folder}
        <input type="file" className="sr-only" multiple {...{ webkitdirectory: "" }} onChange={(e) => setFiles([...(e.currentTarget.files ?? [])])} />
      </label>
      <p className="text-graphite text-sm">{c.note}</p>
    </div>
  );
  const cur = state?.for === files ? state : null;
  const groups = cur?.groups;
  const waste = groups?.reduce((s, g) => s + g[0].size * (g.length - 1), 0) ?? 0;
  const path = (f: File) => (f as File & { webkitRelativePath?: string }).webkitRelativePath || f.name;
  return (
    <div className="space-y-4">
      <Button onClick={() => { setFiles([]); setState(null); }}>{c.other}</Button>
      {cur?.progress && !groups && <p className="text-graphite">{c.working.replace("{p}", cur.progress)}</p>}
      {groups && (
        <>
          <Stats items={[[c.files, files.length], [c.groups, groups.length], [c.waste, formatBytes(waste, locale)]]} />
          {!groups.length && <p>{c.none}</p>}
          {groups.map((g, i) => (
            <Box key={i} title={c.group.replace("{n}", String(g.length)).replace("{size}", formatBytes(g[0].size, locale))}>
              <ul className="font-mono text-sm leading-7 break-all">{g.map((f, j) => <li key={j}>{path(f)}</li>)}</ul>
            </Box>
          ))}
        </>
      )}
    </div>
  );
}
