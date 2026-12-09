import { defineTool } from "@/core/define";

export default defineTool({
  id: "url-encoder",
  category: "developer",
  icon: "globe",
  slug: { tr: "url-kodla", en: "url-encode" },
  name: { tr: "URL kodla / çöz", en: "URL encode / decode" },
  summary: { tr: "Bağlantılardaki %20 gibi kodları çöz ya da metni URL'ye uygun hale getir", en: "Decode %20-style codes in links or make text safe for a URL" },
  keywords: { tr: ["url çöz", "percent encoding", "link kodla", "%20"], en: ["url decoder", "percent encoding", "encodeURIComponent", "%20"] },
  howItWorks: {
    tr: "Bileşen modu bir sorgu parametresi için her özel karakteri kodlar. Tam URL modu / ? & = gibi adres işaretlerine dokunmaz.",
    en: "Component mode encodes every special character, for a single query value. Full URL mode leaves address marks such as / ? & = alone.",
  },
  io: { accepts: ["text/plain"], produces: ["text/plain"] },
  chainable: true,
});
