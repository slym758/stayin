/** Small offline fake-data generator with Turkish and English data sets and a seedable PRNG. */

export const KINDS = ["id", "uuid", "firstName", "lastName", "fullName", "email", "phone", "username", "company", "jobTitle", "city", "country", "street", "postcode", "date", "datetime", "int", "price", "bool", "color", "ipv4", "url", "word", "sentence", "status"] as const;
export type Kind = (typeof KINDS)[number];

const DATA = {
  tr: {
    first: "Ayşe Mehmet Zeynep Mustafa Elif Ahmet Merve Emre Fatma Can Selin Burak Deniz Hakan Ebru Kerem Esra Murat Gizem Onur Derya Oğuz Ceren Serkan Büşra Yusuf İrem Cem Sena Barış".split(" "),
    last: "Yılmaz Kaya Demir Şahin Çelik Yıldız Yıldırım Öztürk Aydın Özdemir Arslan Doğan Kılıç Aslan Çetin Kara Koç Kurt Özkan Şimşek Polat Korkmaz Erdoğan Güneş Aksoy".split(" "),
    city: "İstanbul Ankara İzmir Bursa Antalya Konya Adana Gaziantep Kayseri Eskişehir Trabzon Samsun Mersin Diyarbakır Denizli Muğla Edirne Sakarya".split(" "),
    country: ["Türkiye", "Almanya", "Fransa", "İtalya", "İspanya", "Hollanda", "Japonya", "Kanada", "Brezilya", "Güney Kore"],
    street: ["Atatürk Caddesi", "Cumhuriyet Mahallesi", "İnönü Sokak", "Bağdat Caddesi", "Gazi Bulvarı", "Lale Sokak", "Menekşe Sokak", "Barış Mahallesi"],
    company: ["Anadolu Yazılım A.Ş.", "Ege Lojistik Ltd.", "Marmara Gıda", "Toros Enerji", "Kapadokya Turizm", "Boğaziçi Danışmanlık", "Karadeniz Tekstil", "Mavi Bulut Teknoloji"],
    job: ["Yazılım Geliştirici", "Muhasebe Uzmanı", "Satış Temsilcisi", "Grafik Tasarımcı", "Proje Yöneticisi", "İnsan Kaynakları Uzmanı", "Veri Analisti", "Müşteri Temsilcisi"],
    words: "elma kitap deniz bulut kalem yol ışık rüzgar orman şehir köprü yıldız zaman ses renk harita kapı bahçe çay ekmek".split(" "),
    status: ["aktif", "beklemede", "iptal", "tamamlandı"],
    phone: () => `+90 5${pick(["32", "33", "42", "44", "05", "06", "52", "53"])} ${num(100, 999)} ${num(10, 99)} ${num(10, 99)}`,
    post: () => String(num(1000, 81999)).padStart(5, "0"),
    domain: ["ornek.com", "posta.com.tr", "firma.net", "mail.com"],
  },
  en: {
    first: "Olivia Liam Emma Noah Ava Oliver Sophia James Mia Lucas Amelia Mason Harper Ethan Ella Henry Grace Leo Chloe Jack Lily Owen Zoe Isaac Nora Ryan Ruby Theo Ivy Sam".split(" "),
    last: "Smith Johnson Williams Brown Jones Garcia Miller Davis Wilson Moore Taylor Anderson Thomas Jackson White Harris Martin Thompson Clark Lewis Walker Hall Young King Wright".split(" "),
    city: "London Manchester Leeds Bristol Edinburgh Dublin Boston Chicago Denver Seattle Austin Toronto Sydney Auckland Portland Atlanta".split(" "),
    country: ["United Kingdom", "United States", "Canada", "Australia", "Ireland", "Germany", "France", "Japan", "Brazil", "New Zealand"],
    street: ["High Street", "Station Road", "Main Street", "Park Avenue", "Church Lane", "Mill Road", "Oak Drive", "Elm Street"],
    company: ["Northwind Labs", "Bluefin Logistics", "Acorn Foods", "Brightside Energy", "Harbor Travel", "Summit Consulting", "Maple Textiles", "Cloudline Tech"],
    job: ["Software Engineer", "Accountant", "Sales Representative", "Graphic Designer", "Project Manager", "HR Specialist", "Data Analyst", "Support Agent"],
    words: "apple book ocean cloud pencil road light wind forest city bridge star time sound color map door garden tea bread".split(" "),
    status: ["active", "pending", "cancelled", "completed"],
    phone: () => `+1 ${num(201, 989)}-${num(200, 999)}-${String(num(0, 9999)).padStart(4, "0")}`,
    post: () => String(num(10000, 99999)),
    domain: ["example.com", "mail.com", "company.io", "inbox.net"],
  },
};

let state = 1;
export function seed(n: number) { state = n >>> 0 || 1; }
/** mulberry32 */
export function rand() {
  state = (state + 0x6d2b79f5) >>> 0;
  let t = state;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const num = (a: number, b: number) => a + Math.floor(rand() * (b - a + 1));
const pick = <T,>(xs: readonly T[]) => xs[Math.floor(rand() * xs.length)];
const ascii = (s: string) => s.toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
const hex = (n: number) => Array.from({ length: n }, () => num(0, 15).toString(16)).join("");

export function makeRow(fields: { name: string; kind: Kind }[], i: number, locale: "tr" | "en"): Record<string, unknown> {
  const d = DATA[locale];
  const first = pick(d.first), last = pick(d.last);
  const row: Record<string, unknown> = {};
  for (const f of fields) {
    row[f.name] = (() => {
      switch (f.kind) {
        case "id": return i + 1;
        case "uuid": return `${hex(8)}-${hex(4)}-4${hex(3)}-${pick(["8", "9", "a", "b"])}${hex(3)}-${hex(12)}`;
        case "firstName": return first;
        case "lastName": return last;
        case "fullName": return `${first} ${last}`;
        case "email": return `${ascii(first)}.${ascii(last)}${rand() < 0.3 ? num(1, 99) : ""}@${pick(d.domain)}`;
        case "phone": return d.phone();
        case "username": return `${ascii(first)}${pick(["_", ".", ""])}${ascii(last).slice(0, num(2, 5))}${num(1, 999)}`;
        case "company": return pick(d.company);
        case "jobTitle": return pick(d.job);
        case "city": return pick(d.city);
        case "country": return pick(d.country);
        case "street": return locale === "tr" ? `${pick(d.street)} No: ${num(1, 180)}` : `${num(1, 280)} ${pick(d.street)}`;
        case "postcode": return d.post();
        case "date": return new Date(Date.UTC(num(2020, 2026), num(0, 11), num(1, 28))).toISOString().slice(0, 10);
        case "datetime": return new Date(Date.UTC(num(2020, 2026), num(0, 11), num(1, 28), num(0, 23), num(0, 59), num(0, 59))).toISOString();
        case "int": return num(1, 1000);
        case "price": return Math.round(rand() * 100000) / 100;
        case "bool": return rand() < 0.5;
        case "color": return `#${hex(6)}`;
        case "ipv4": return `${num(1, 223)}.${num(0, 255)}.${num(0, 255)}.${num(1, 254)}`;
        case "url": return `https://${pick(d.domain)}/${pick(d.words)}/${num(1, 999)}`;
        case "word": return pick(d.words);
        case "sentence": { const w = Array.from({ length: num(5, 10) }, () => pick(d.words)).join(" "); return w.charAt(0).toLocaleUpperCase(locale) + w.slice(1) + "."; }
        case "status": return pick(d.status);
      }
    })();
  }
  return row;
}
