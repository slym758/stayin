"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { TextInput } from "@/components/tool/Panels";

type S = [number, string, string, string]; // code, name, tr, en
const CODES: S[] = [
  [100, "Continue", "Başlıklar alındı, gövdeyi gönderebilirsin.", "Headers received; go ahead and send the body."],
  [101, "Switching Protocols", "Sunucu istenen protokole (ör. WebSocket) geçiyor.", "The server is switching protocols (e.g. to WebSocket)."],
  [103, "Early Hints", "Son yanıt gelmeden önce önceden yüklenecek kaynakları bildirir.", "Lets the browser preload resources before the final response."],
  [200, "OK", "İstek başarılı.", "The request succeeded."],
  [201, "Created", "Yeni bir kaynak oluşturuldu; adresi genellikle Location başlığındadır.", "A new resource was created, usually linked in the Location header."],
  [202, "Accepted", "İstek kabul edildi ama işlem henüz bitmedi (arka plan işi).", "Accepted for processing but not finished yet (background job)."],
  [204, "No Content", "Başarılı, döndürülecek gövde yok (ör. silme).", "Succeeded with no body to return (e.g. a delete)."],
  [206, "Partial Content", "Range isteğine yanıt olarak dosyanın bir parçası gönderildi.", "Part of a file sent in reply to a Range request."],
  [301, "Moved Permanently", "Kaynak kalıcı olarak taşındı; arama motorları yeni adresi kullanır.", "Moved permanently; search engines switch to the new URL."],
  [302, "Found", "Geçici yönlendirme.", "Temporary redirect."],
  [303, "See Other", "Sonucu başka bir adreste GET ile al (form gönderiminden sonra).", "Fetch the result elsewhere with GET (after a form post)."],
  [304, "Not Modified", "Önbellekteki sürüm hâlâ geçerli; gövde gönderilmedi.", "Your cached copy is still valid; no body sent."],
  [307, "Temporary Redirect", "Geçici yönlendirme; yöntem ve gövde korunur.", "Temporary redirect that keeps the method and body."],
  [308, "Permanent Redirect", "Kalıcı yönlendirme; yöntem ve gövde korunur.", "Permanent redirect that keeps the method and body."],
  [400, "Bad Request", "İstek hatalı biçimde (bozuk JSON, eksik alan).", "Malformed request (broken JSON, missing field)."],
  [401, "Unauthorized", "Kimlik doğrulama gerekli ya da geçersiz.", "Authentication is missing or invalid."],
  [402, "Payment Required", "Ödeme gerekli; bazı API'ler kota ve abonelik için kullanır.", "Payment required; some APIs use it for quotas and billing."],
  [403, "Forbidden", "Kim olduğun biliniyor ama bu işleme yetkin yok.", "You are known but not allowed to do this."],
  [404, "Not Found", "Kaynak bulunamadı.", "The resource doesn't exist."],
  [405, "Method Not Allowed", "Bu adres bu HTTP yöntemini desteklemiyor.", "This URL doesn't support that HTTP method."],
  [406, "Not Acceptable", "Accept başlığına uygun bir biçim üretilemiyor.", "No format matches the Accept header."],
  [408, "Request Timeout", "İstemci isteği zamanında tamamlamadı.", "The client took too long to send the request."],
  [409, "Conflict", "Kaynağın mevcut durumuyla çakışma (ör. sürüm farkı).", "Conflicts with the resource's current state (e.g. version clash)."],
  [410, "Gone", "Kaynak kalıcı olarak kaldırıldı.", "The resource was removed for good."],
  [411, "Length Required", "Content-Length başlığı gerekli.", "A Content-Length header is required."],
  [412, "Precondition Failed", "If-Match gibi bir ön koşul tutmadı.", "A precondition such as If-Match failed."],
  [413, "Content Too Large", "Gövde sunucunun sınırından büyük.", "The body exceeds the server's limit."],
  [414, "URI Too Long", "Adres çok uzun.", "The URL is too long."],
  [415, "Unsupported Media Type", "Content-Type desteklenmiyor.", "The Content-Type isn't supported."],
  [416, "Range Not Satisfiable", "İstenen bayt aralığı dosyada yok.", "The requested byte range isn't available."],
  [418, "I'm a teapot", "1998 nisan şakası; bazı sunucular bot engellemede kullanır.", "A 1998 April Fools' joke, sometimes used to turn away bots."],
  [422, "Unprocessable Content", "Biçim doğru ama içerik doğrulamadan geçmedi.", "Well-formed but failed validation."],
  [425, "Too Early", "Tekrar oynatılabilecek erken veri reddedildi.", "Refused to process data that might be replayed."],
  [428, "Precondition Required", "Çakışmaları önlemek için koşullu istek gerekli.", "A conditional request is required to avoid conflicts."],
  [429, "Too Many Requests", "Hız sınırı aşıldı; Retry-After kadar bekle.", "Rate limited; wait for Retry-After."],
  [431, "Request Header Fields Too Large", "Başlıklar (genellikle çerezler) çok büyük.", "Headers (often cookies) are too large."],
  [451, "Unavailable For Legal Reasons", "Hukuki nedenlerle erişime kapalı.", "Blocked for legal reasons."],
  [500, "Internal Server Error", "Sunucuda beklenmeyen bir hata oluştu.", "Something unexpected broke on the server."],
  [501, "Not Implemented", "Sunucu bu işlevi desteklemiyor.", "The server doesn't support this functionality."],
  [502, "Bad Gateway", "Ara sunucu, arkadaki sunucudan geçersiz yanıt aldı.", "A proxy got an invalid response from upstream."],
  [503, "Service Unavailable", "Sunucu geçici olarak hizmet veremiyor (bakım, aşırı yük).", "Temporarily unavailable (maintenance, overload)."],
  [504, "Gateway Timeout", "Ara sunucu, arkadaki sunucudan zamanında yanıt alamadı.", "A proxy timed out waiting for upstream."],
  [505, "HTTP Version Not Supported", "HTTP sürümü desteklenmiyor.", "The HTTP version isn't supported."],
  [507, "Insufficient Storage", "Sunucuda yer kalmadı (WebDAV).", "The server ran out of storage (WebDAV)."],
  [511, "Network Authentication Required", "Ağa erişim için giriş gerekli (otel, kafe Wi-Fi).", "Network login required (hotel or café Wi-Fi)."],
];
const GROUPS = [
  [1, { tr: "1xx Bilgi", en: "1xx Informational" }, "bg-[#b4d5f3]"],
  [2, { tr: "2xx Başarılı", en: "2xx Success" }, "bg-[#aee0c8]"],
  [3, { tr: "3xx Yönlendirme", en: "3xx Redirection" }, "bg-[#f2dc96]"],
  [4, { tr: "4xx İstemci hatası", en: "4xx Client error" }, "bg-[#f3c7a8]"],
  [5, { tr: "5xx Sunucu hatası", en: "5xx Server error" }, "bg-[#f3b3c5]"],
] as const;

export default function HttpStatus() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [q, setQ] = useState("");
  const s = q.trim().toLocaleLowerCase(locale);
  const list = CODES.filter(([c, n, t, e]) => !s || String(c).startsWith(s) || `${n} ${t} ${e}`.toLocaleLowerCase(locale).includes(s));

  return (
    <div className="space-y-5">
      <TextInput label={tr ? "Kod ya da kelime ara (404, yönlendirme, timeout…)" : "Search code or word (404, redirect, timeout…)"} value={q} onChange={setQ} mono={false} />
      {GROUPS.map(([g, label, color]) => {
        const items = list.filter(([c]) => Math.floor(c / 100) === g);
        if (!items.length) return null;
        return (
          <section key={g}>
            <h2 className="font-display mb-2 text-lg font-bold">{label[locale]}</h2>
            <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
              {items.map(([c, n, t, e]) => (
                <li key={c} className="flex gap-3 rounded-[12px] border-[1.5px] border-ink bg-chalk p-3">
                  <span className={`h-fit rounded-[8px] border-[1.5px] border-ink px-2 py-0.5 font-mono font-bold text-[#1A1915] ${color}`}>{c}</span>
                  <div><div className="font-semibold">{n}</div><p className="text-graphite text-sm">{tr ? t : e}</p></div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      {!list.length && <p className="text-graphite">{tr ? "Eşleşen kod yok." : "No matching code."}</p>}
    </div>
  );
}
