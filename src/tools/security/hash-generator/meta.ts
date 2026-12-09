import { defineTool } from "@/core/define";

export default defineTool({
  id: "hash-generator",
  category: "security",
  icon: "hash",
  slug: { tr: "hash-olustur", en: "hash-generator" },
  name: { tr: "Hash oluştur ve dosya doğrula", en: "Hash generator and checksum" },
  summary: { tr: "Metnin ya da dosyanın SHA-256, SHA-512 ve SHA-1 özetini çıkar, karşılaştır", en: "Get SHA-256, SHA-512 and SHA-1 of text or a file and compare checksums" },
  keywords: { tr: ["sha256", "checksum", "dosya doğrula", "özet", "sha512"], en: ["sha256", "checksum", "verify file", "file hash", "sha512", "sha1"] },
  howItWorks: {
    tr: "Özet, tarayıcının yerleşik Web Crypto altyapısıyla hesaplanır; dosya yüklenmez. İndirdiğin bir dosyanın sitede yazan özetini yapıştır, eşleşip eşleşmediğini hemen gör.",
    en: "Hashes are computed with the browser's built-in Web Crypto, and files are never uploaded. Paste the checksum a download page lists to see at once whether it matches.",
  },
  io: { accepts: [], produces: [] },
  chainable: false,
});
