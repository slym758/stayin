import { defineTool } from "@/core/define";

export default defineTool({
  id: "jwt-decoder",
  category: "developer",
  icon: "ticket",
  slug: { tr: "jwt-coz", en: "jwt-decoder" },
  name: { tr: "JWT çözücü", en: "JWT decoder" },
  summary: { tr: "JWT token'ın başlığını, içeriğini ve bitiş süresini gör", en: "See a JWT's header, payload and expiry" },
  keywords: { tr: ["jwt oku", "token çöz", "bearer", "exp"], en: ["decode jwt", "jwt parser", "bearer token", "token expiry"] },
  howItWorks: {
    tr: "Token'ın ilk iki parçası Base64URL olarak çözülüp JSON gösterilir. İmza doğrulanmaz; bunun için gizli anahtar gerekir. Token cihazından çıkmadığı için gerçek token'ları güvenle yapıştırabilirsin.",
    en: "The first two parts of the token are Base64URL-decoded and shown as JSON. The signature is not verified, which needs the secret key. The token never leaves your device, so real tokens are safe to paste.",
  },
  io: { accepts: [], produces: [] },
  chainable: false,
});
