import { defineTool } from "@/core/define";

export default defineTool({
  id: "base64",
  category: "developer",
  icon: "binary",
  slug: { tr: "base64", en: "base64" },
  name: { tr: "Base64 kodla / çöz", en: "Base64 encode / decode" },
  summary: { tr: "Metni Base64'e çevir ya da Base64'ü metne geri çöz", en: "Turn text into Base64 or decode Base64 back to text" },
  keywords: { tr: ["base64 çöz", "base64 çevir", "kodlama", "decode"], en: ["base64 decoder", "base64 encoder", "decode", "encode", "base64url"] },
  howItWorks: {
    tr: "Metin önce UTF-8 baytlarına çevrilir, böylece Türkçe karakterler ve emojiler bozulmaz. URL güvenli seçenek + ve / yerine - ve _ kullanır.",
    en: "Text is turned into UTF-8 bytes first, so accented letters and emoji survive. The URL-safe option uses - and _ instead of + and /.",
  },
  io: { accepts: ["text/plain"], produces: ["text/plain"] },
  chainable: true,
});
