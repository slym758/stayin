import { defineTool } from "@/core/define";

export default defineTool({
  id: "request-builder",
  category: "developer",
  icon: "send",
  slug: {
    tr: "http-istek-olusturucu",
    en: "http-request-builder"
  },
  name: {
    tr: "HTTP istek kodu oluşturucu",
    en: "HTTP request code generator"
  },
  summary: {
    tr: "Yöntem, başlık, kimlik doğrulama ve gövde seç; 9 dilde hazır kod al",
    en: "Pick method, headers, auth and body; get ready code in 9 languages"
  },
  keywords: {
    tr: [
      "api isteği",
      "fetch kodu",
      "curl oluştur"
    ],
    en: [
      "http request generator",
      "fetch code generator",
      "api request builder"
    ]
  },
  howItWorks: {
    tr: "Formu doldurdukça istek; curl, JavaScript fetch, Axios, Node.js, Python requests, HTTPie, Go, PHP ve PowerShell kodu olarak yazılır. Sorgu parametreleri kodlanır, Bearer, Basic ve API anahtarı kimlik doğrulaması ile JSON, form ve metin gövdeleri desteklenir. İstek gönderilmez; yalnızca kod üretilir.",
    en: "As you fill in the form, the request is written as curl, JavaScript fetch, Axios, Node.js, Python requests, HTTPie, Go, PHP and PowerShell code. Query parameters are encoded; Bearer, Basic and API-key auth and JSON, form and text bodies are supported. Nothing is sent; only code is generated."
  },
  io: {
    accepts: [],
    produces: [
      "text/plain"
    ]
  },
  chainable: false
});
