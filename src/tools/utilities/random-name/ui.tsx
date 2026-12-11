"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { pick } from "@/core/random";
import { CopyButton } from "@/components/ui/CopyButton";
import { Choice } from "@/components/tool/controls";

const sp = (s: string) => s.split(" ");
const NAMES = {
  tr: {
    f: sp("Ayşe Zeynep Elif Merve Fatma Selin Ebru Esra Gizem Derya Ceren Büşra İrem Sena Defne Ecrin Nehir Asya Duru Azra Eylül Ada Melis Yağmur Damla Buse Cansu Pınar Tuğba Gamze Hande Sibel Özlem Aslı Begüm Nazlı Su Ela Lara Mira"),
    m: sp("Mehmet Mustafa Ahmet Emre Can Burak Hakan Kerem Murat Onur Oğuz Serkan Yusuf Cem Barış Ali Eymen Ömer Kaan Arda Efe Mert Berk Alp Deniz Tolga Volkan Uğur Erkan Kaya Batuhan Furkan Emir Aras Doruk Çınar Atlas Poyraz Kuzey Yiğit"),
    l: sp("Yılmaz Kaya Demir Şahin Çelik Yıldız Yıldırım Öztürk Aydın Özdemir Arslan Doğan Kılıç Aslan Çetin Kara Koç Kurt Özkan Şimşek Polat Korkmaz Güneş Aksoy Erdem Tekin Ünal Aktaş Avcı Bulut Keskin Uçar Bozkurt Taş Ateş Karaca Turan Sezer Özer Duman"),
  },
  en: {
    f: sp("Olivia Emma Ava Sophia Mia Amelia Harper Ella Grace Chloe Lily Zoe Nora Ruby Ivy Charlotte Isla Freya Hazel Violet Aurora Luna Stella Maya Alice Clara Ellie Hannah Lucy Rose Sarah Leah Anna Eva Iris Julia Naomi Quinn Sadie Tessa"),
    m: sp("Liam Noah Oliver James Lucas Mason Ethan Henry Leo Jack Owen Isaac Ryan Theo Sam Benjamin Elijah Daniel Samuel Max Arthur Finn Hugo Felix Oscar Miles Adam Caleb Dylan Eli Gabriel Jacob Joel Logan Luke Nathan Peter Simon Tom Wyatt"),
    l: sp("Smith Johnson Williams Brown Jones Garcia Miller Davis Wilson Moore Taylor Anderson Thomas Jackson White Harris Martin Thompson Clark Lewis Walker Hall Young King Wright Scott Green Baker Adams Nelson Hill Campbell Mitchell Carter Roberts Turner Phillips Parker Evans Collins"),
  },
};
const NICK_A = { tr: sp("Gizli Hızlı Mavi Kızıl Sessiz Neşeli Cesur Uykucu Parlak Gece Altın Demir Rüzgâr Yıldız Kuantum"), en: sp("Silent Swift Blue Crimson Lucky Brave Sleepy Bright Night Golden Iron Cosmic Quantum Clever Wild") };
const NICK_B = { tr: sp("Kartal Tilki Kurt Baykuş Panda Ejder Kaplan Martı Şimşek Gölge Pusula Kuyrukluyıldız Kaplumbağa Sincap Yunus"), en: sp("Falcon Fox Wolf Owl Panda Dragon Tiger Gull Bolt Shadow Compass Comet Turtle Squirrel Dolphin") };

type Kind = "full" | "first" | "nick";
type G = "any" | "f" | "m";

export default function RandomName() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [lang, setLang] = useState<"tr" | "en">(locale);
  const [g, setG] = useState<G>("any");
  const [kind, setKind] = useState<Kind>("full");
  const [n, setN] = useState(10);
  const [seed, setSeed] = useState(0);
  const names = useMemo(() => {
    void seed;
    const D = NAMES[lang];
    return Array.from({ length: n }, () => {
      if (kind === "nick") return `${pick(NICK_A[lang])}${pick(NICK_B[lang])}${pick(["", "", "", "", "7", "42", "99", "3", "_x", "01"])}`;
      const first = pick(g === "any" ? [...D.f, ...D.m] : D[g]);
      return kind === "first" ? first : `${first} ${pick(D.l)}`;
    });
  }, [lang, g, kind, n, seed]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <Choice label={tr ? "Dil" : "Language"} value={lang} onChange={setLang} options={[{ value: "tr", label: "Türkçe" }, { value: "en", label: "English" }]} />
        <Choice label={tr ? "Tür" : "Kind"} value={kind} onChange={setKind} options={[{ value: "full", label: tr ? "Ad soyad" : "Full name" }, { value: "first", label: tr ? "Yalnız ad" : "First name" }, { value: "nick", label: tr ? "Kullanıcı adı" : "Username" }]} />
        {kind !== "nick" && <Choice label={tr ? "Cinsiyet" : "Gender"} value={g} onChange={setG} options={[{ value: "any", label: tr ? "Karışık" : "Any" }, { value: "f", label: tr ? "Kadın" : "Female" }, { value: "m", label: tr ? "Erkek" : "Male" }]} />}
        <Choice label={tr ? "Adet" : "Count"} value={n} onChange={setN} options={[1, 5, 10, 25, 50].map((v) => ({ value: v, label: String(v) }))} />
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={() => setSeed((s) => s + 1)} className="rounded-full bg-ink shadow-[0_10px_24px_-12px_rgba(0,0,0,.6)] px-6 py-2.5 font-semibold text-[var(--paper-solid)]">{tr ? "Yeni isimler" : "New names"}</button>
        <CopyButton text={names.join("\n")} />
      </div>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {names.map((x, i) => <li key={i} className="flex items-center justify-between rounded-[14px] border border-ink bg-chalk px-3 py-2"><span className="font-medium">{x}</span><CopyButton text={x} compact /></li>)}
      </ul>
      <p className="text-graphite text-sm">{tr ? "İsimler rastgele birleştirilir; gerçek bir kişiyle eşleşmesi tesadüftür. Test verisi, karakter adı ya da örnek içerik için." : "Names are combined at random; any match with a real person is coincidence. For test data, characters or sample content."}</p>
    </div>
  );
}
