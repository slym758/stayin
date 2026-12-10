/** Recognize common QR payload formats and pull out readable fields. */

const unesc = (s: string) => s.replace(/\\([\\;,:"])/g, "$1");
/** Split on `sep` not preceded by a backslash. */
function splitEsc(s: string, sep: string): string[] {
  const out: string[] = [];
  let cur = "";
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "\\" && i + 1 < s.length) { cur += s[i] + s[i + 1]; i++; }
    else if (s[i] === sep) { out.push(cur); cur = ""; }
    else cur += s[i];
  }
  out.push(cur);
  return out;
}

export function describePayload(text: string, locale: "tr" | "en"): { kind: string; rows: [string, string][]; url?: string } {
  const tr = locale === "tr";
  const t = text.trim();
  if (/^WIFI:/i.test(t)) {
    const f: Record<string, string> = {};
    for (const part of splitEsc(t.slice(5), ";")) { const i = part.indexOf(":"); if (i > 0) f[part.slice(0, i).toUpperCase()] = unesc(part.slice(i + 1)); }
    return { kind: "Wi-Fi", rows: [[tr ? "Ağ adı" : "Network", f.S ?? ""], [tr ? "Şifre" : "Password", f.P ?? (tr ? "(yok)" : "(none)")], [tr ? "Güvenlik" : "Security", f.T || "nopass"], ...(f.H === "true" ? [[tr ? "Gizli ağ" : "Hidden", tr ? "evet" : "yes"] as [string, string]] : [])] };
  }
  if (/^BEGIN:VCARD/i.test(t)) {
    const get = (k: string) => t.split(/\r?\n/).filter((l) => l.toUpperCase().startsWith(k)).map((l) => unesc(l.slice(l.indexOf(":") + 1)).replace(/\\n/g, " ").replace(/;+/g, " ").trim());
    const rows: [string, string][] = [];
    const add = (label: string, v: string[]) => v.filter(Boolean).forEach((x) => rows.push([label, x]));
    add(tr ? "Ad" : "Name", get("FN")); add(tr ? "Şirket" : "Company", get("ORG")); add(tr ? "Unvan" : "Title", get("TITLE"));
    add(tr ? "Telefon" : "Phone", get("TEL")); add(tr ? "E-posta" : "Email", get("EMAIL")); add("Web", get("URL")); add(tr ? "Adres" : "Address", get("ADR"));
    return { kind: tr ? "Kartvizit" : "Contact", rows };
  }
  if (/^MECARD:/i.test(t)) {
    const rows: [string, string][] = [];
    const L: Record<string, string> = { N: tr ? "Ad" : "Name", TEL: tr ? "Telefon" : "Phone", EMAIL: tr ? "E-posta" : "Email", ORG: tr ? "Şirket" : "Company", URL: "Web", ADR: tr ? "Adres" : "Address", NOTE: tr ? "Not" : "Note" };
    for (const part of splitEsc(t.slice(7), ";")) { const i = part.indexOf(":"); if (i > 0 && L[part.slice(0, i)]) rows.push([L[part.slice(0, i)], unesc(part.slice(i + 1)).replace(/,/, " ")]); }
    return { kind: tr ? "Kartvizit" : "Contact", rows };
  }
  if (/^mailto:/i.test(t)) {
    const u = new URL(t);
    return { kind: tr ? "E-posta" : "Email", rows: [[tr ? "Alıcı" : "To", decodeURIComponent(u.pathname)], ...(u.searchParams.get("subject") ? [[tr ? "Konu" : "Subject", u.searchParams.get("subject")!] as [string, string]] : []), ...(u.searchParams.get("body") ? [[tr ? "Mesaj" : "Body", u.searchParams.get("body")!] as [string, string]] : [])] };
  }
  if (/^(smsto|sms):/i.test(t)) { const [, num, ...msg] = t.split(":"); return { kind: "SMS", rows: [[tr ? "Numara" : "Number", num], [tr ? "Mesaj" : "Message", msg.join(":")]] }; }
  if (/^tel:/i.test(t)) return { kind: tr ? "Telefon" : "Phone", rows: [[tr ? "Numara" : "Number", t.slice(4)]] };
  const geo = t.match(/^geo:(-?[\d.]+),(-?[\d.]+)/i);
  if (geo) return { kind: tr ? "Konum" : "Location", rows: [[tr ? "Enlem" : "Latitude", geo[1]], [tr ? "Boylam" : "Longitude", geo[2]]], url: `https://www.openstreetmap.org/?mlat=${geo[1]}&mlon=${geo[2]}#map=16/${geo[1]}/${geo[2]}` };
  if (/^otpauth:\/\//i.test(t)) { const u = new URL(t); return { kind: "2FA (TOTP)", rows: [[tr ? "Hesap" : "Account", decodeURIComponent(u.pathname.slice(1))], [tr ? "Yayıncı" : "Issuer", u.searchParams.get("issuer") ?? ""]] }; }
  if (/^https?:\/\/\S+$/i.test(t)) return { kind: tr ? "Bağlantı" : "Link", rows: [], url: t };
  if (/^\d{8,14}$/.test(t)) return { kind: tr ? "Ürün kodu" : "Product code", rows: [] };
  return { kind: tr ? "Metin" : "Text", rows: [] };
}
