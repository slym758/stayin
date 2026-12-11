"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { CopyButton } from "@/components/ui/CopyButton";
import { TextInput } from "@/components/tool/Panels";

type Row = [platform: string, tr: string, en: string, w: number, h: number];
const SIZES: Row[] = [
  ["Instagram", "Kare gönderi", "Square post", 1080, 1080],
  ["Instagram", "Dikey gönderi", "Portrait post", 1080, 1350],
  ["Instagram", "Yatay gönderi", "Landscape post", 1080, 566],
  ["Instagram", "Hikâye / Reels", "Story / Reels", 1080, 1920],
  ["Instagram", "Profil fotoğrafı", "Profile photo", 320, 320],
  ["TikTok", "Video", "Video", 1080, 1920],
  ["YouTube", "Küçük resim", "Thumbnail", 1280, 720],
  ["YouTube", "Kanal kapağı", "Channel banner", 2560, 1440],
  ["YouTube", "Shorts", "Shorts", 1080, 1920],
  ["YouTube", "Profil fotoğrafı", "Profile photo", 800, 800],
  ["X", "Gönderi görseli", "Post image", 1600, 900],
  ["X", "Kapak", "Header", 1500, 500],
  ["X", "Profil fotoğrafı", "Profile photo", 400, 400],
  ["Facebook", "Gönderi", "Post", 1200, 630],
  ["Facebook", "Kapak", "Cover", 851, 315],
  ["Facebook", "Hikâye", "Story", 1080, 1920],
  ["LinkedIn", "Gönderi", "Post", 1200, 627],
  ["LinkedIn", "Kişisel kapak", "Profile banner", 1584, 396],
  ["LinkedIn", "Şirket kapağı", "Company cover", 1128, 191],
  ["Pinterest", "Pin", "Pin", 1000, 1500],
  ["Threads", "Gönderi", "Post", 1080, 1350],
  ["WhatsApp", "Durum", "Status", 1080, 1920],
  ["Open Graph", "Bağlantı önizlemesi", "Link preview", 1200, 630],
];
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

export default function SocialImageSizes() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [q, setQ] = useState("");
  const rows = SIZES.filter((r) => `${r[0]} ${r[1]} ${r[2]}`.toLocaleLowerCase(locale).includes(q.toLocaleLowerCase(locale)));
  return (
    <div className="space-y-4">
      <TextInput label={tr ? "Platform ya da tür ara" : "Search platform or type"} value={q} onChange={setQ} mono={false} placeholder="Instagram, story, kapak…" />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead><tr className="border-b-[1.5px] border-ink"><th className="py-2 pr-3">{tr ? "Platform" : "Platform"}</th><th className="py-2 pr-3">{tr ? "Tür" : "Type"}</th><th className="py-2 pr-3">{tr ? "Boyut (px)" : "Size (px)"}</th><th className="py-2 pr-3">{tr ? "Oran" : "Ratio"}</th><th className="py-2">{tr ? "Şekil" : "Shape"}</th></tr></thead>
          <tbody>
            {rows.map(([p, a, b, w, h]) => {
              const g = gcd(w, h), max = 36, sw = w >= h ? max : (max * w) / h, sh = h >= w ? max : (max * h) / w;
              return (
                <tr key={p + a} className="border-b border-ink/10">
                  <td className="py-2 pr-3 font-medium">{p}</td>
                  <td className="py-2 pr-3">{tr ? a : b}</td>
                  <td className="py-2 pr-3"><span className="inline-flex items-center gap-2 font-mono">{w} × {h}<CopyButton compact text={`${w}x${h}`} /></span></td>
                  <td className="py-2 pr-3 font-mono">{w / g > 50 ? (w / h).toFixed(2) + ":1" : `${w / g}:${h / g}`}</td>
                  <td className="py-2"><span className="block rounded-[3px] border-[1.5px] border-ink bg-[#ff8a5b]/60" style={{ width: sw, height: sh }} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-graphite text-sm">{tr ? "Ölçüler platformların önerdiği değerlerdir ve zamanla değişebilir. Görseli bu ölçülere getirmek için Orana göre kırp ya da Sosyal medya görseli aracını kullanabilirsin." : "Sizes are the platforms' recommended values and can change over time. Use Crop to ratio or the Social image tool to fit your image."}</p>
    </div>
  );
}
