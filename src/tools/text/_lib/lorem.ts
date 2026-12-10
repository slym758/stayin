import { LOREM } from "@/ops/text";

const TR = "bir zaman sonra güzel bahçe deniz akşam sabah ışık yol şehir ev kapı pencere rüzgar yağmur güneş bulut dağ orman kitap kalem defter masa sandalye çay kahve ekmek su ateş toprak hava renk ses söz yüz göz el yürek umut sevgi düşünce hayal yolculuk insan çocuk kadın adam arkadaş komşu sokak meydan köprü liman gemi tren istasyon saat gün gece hafta yıl ay yıldız sessiz uzun kısa yeni eski büyük küçük sıcak serin yumuşak sakin hızlı yavaş açık kapalı derin hafif ve ile ama gibi için kadar sonra önce artık hep yine belki şimdi bugün yarın burada orada".split(" ");

export type LoremUnit = "paragraphs" | "sentences" | "words";

/** Seeded so the same settings give the same text until the user asks for a new one. */
export function lorem(unit: LoremUnit, count: number, lang: "la" | "tr", classic: boolean, seed: number): string {
  let s = seed >>> 0 || 1;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const bank = lang === "tr" ? TR : LOREM;
  const pick = () => bank[Math.floor(rnd() * bank.length)];
  const cap = (w: string) => w.charAt(0).toLocaleUpperCase(lang === "tr" ? "tr" : "en") + w.slice(1);
  const sentence = () => {
    const n = 6 + Math.floor(rnd() * 10);
    const ws = Array.from({ length: n }, pick);
    if (n > 9 && rnd() < 0.5) ws[Math.floor(n / 2)] += ",";
    return cap(ws.join(" ")) + ".";
  };
  const opener = lang === "tr" ? "Lorem ipsum dolor sit amet" : "Lorem ipsum dolor sit amet, consectetur adipiscing elit";
  const n = Math.max(1, Math.min(500, Math.floor(count)));
  if (unit === "words") {
    const ws = Array.from({ length: n }, pick);
    if (classic) ws.splice(0, Math.min(5, n), ...LOREM.slice(0, Math.min(5, n)));
    return cap(ws.join(" ")) + ".";
  }
  if (unit === "sentences") {
    const ss = Array.from({ length: n }, sentence);
    if (classic) ss[0] = opener + ".";
    return ss.join(" ");
  }
  const ps = Array.from({ length: n }, () => Array.from({ length: 3 + Math.floor(rnd() * 4) }, sentence).join(" "));
  if (classic) ps[0] = `${opener}. ${ps[0]}`;
  return ps.join("\n\n");
}
