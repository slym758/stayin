"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { Box, ResultRows } from "@/components/tool/Panels";
import { Toggle } from "@/components/tool/controls";
import { analyse, crackSeconds, humanTime } from "./strength";

const LABELS = { tr: ["Çok zayıf", "Zayıf", "Orta", "Güçlü", "Çok güçlü"], en: ["Very weak", "Weak", "Fair", "Strong", "Very strong"] };
const COLORS = ["#f3b3c5", "#f7c99b", "#fbe38e", "#bfe3a8", "#aee0c8"];
const ISSUES = {
  tr: { common: "Çok yaygın bir parola ya da ona çok yakın; ilk denenenlerden.", repeat: "Aynı karakter üst üste tekrar ediyor.", sequence: "Klavye ya da sayı dizisi içeriyor (qwer, 1234).", year: "Yıl gibi görünen bir sayı içeriyor.", short: "8 karakterden kısa.", variety: "Yalnızca tek tür karakter kullanılmış." },
  en: { common: "A very common password or close to one; tried first.", repeat: "The same character repeats in a row.", sequence: "Contains a keyboard or number run (qwer, 1234).", year: "Contains something that looks like a year.", short: "Shorter than 8 characters.", variety: "Uses only one kind of character." },
};

export default function PasswordStrength() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const r = analyse(pw);
  return (
    <div className="space-y-5">
      <label className="block">
        <span className="mb-1 block text-sm font-medium">{tr ? "Parola" : "Password"}</span>
        <input type={show ? "text" : "password"} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="off" spellCheck={false} className="w-full rounded-[10px] border-[1.5px] border-ink bg-chalk px-3 py-2.5 font-mono text-lg" placeholder={tr ? "Denemek istediğin parolayı yaz" : "Type a password to test"} />
      </label>
      <Toggle label={tr ? "Parolayı göster" : "Show password"} checked={show} onChange={setShow} />
      {pw && (
        <>
          <div className="flex gap-1.5" aria-hidden>{[0, 1, 2, 3, 4].map((i) => <span key={i} className="h-2.5 flex-1 rounded-full border border-ink/30" style={{ background: i <= r.score ? COLORS[r.score] : "transparent" }} />)}</div>
          <p className="rounded-[12px] border-[1.5px] border-ink p-4 font-display text-2xl font-bold text-[#1a1915]" style={{ background: COLORS[r.score] }}>{LABELS[locale][r.score]}</p>
          <Box>
            <ResultRows mono={false} rows={[
              [tr ? "Tahmini entropi" : "Estimated entropy", `${Math.round(r.bits)} bit`],
              [tr ? "Uzunluk" : "Length", String([...pw].length)],
              [tr ? "Çevrimiçi saldırı (saniyede 10 deneme)" : "Online attack (10 guesses/s)", humanTime(crackSeconds(r.bits, 10), tr)],
              [tr ? "Çevrimdışı hızlı özet (saniyede 10 milyar)" : "Offline fast hash (10 billion/s)", humanTime(crackSeconds(r.bits, 1e10), tr)],
            ]} />
          </Box>
          {r.issues.length > 0 && <ul className="list-disc space-y-1 pl-5">{r.issues.map((i) => <li key={i}>{ISSUES[locale][i as keyof (typeof ISSUES)["tr"]]}</li>)}</ul>}
        </>
      )}
      <p className="text-graphite text-sm">{tr ? "Parola yalnızca bu sekmede değerlendirilir; hiçbir yere gönderilmez, kaydedilmez. Sonuç bir tahmindir: en iyisi uzun, rastgele ve her sitede farklı parolalar." : "The password is checked only in this tab; it is never sent or stored. The result is an estimate: long, random and unique-per-site passwords are best."}</p>
    </div>
  );
}
