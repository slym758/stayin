export interface Contact {
  first: string; last: string; org: string; title: string;
  phone: string; mobile: string; email: string; url: string;
  street: string; city: string; zip: string; country: string; note: string;
}

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");

/** vCard 3.0, the version phone contact apps read most reliably from a QR code. */
export function vcard(c: Contact): string {
  const L = ["BEGIN:VCARD", "VERSION:3.0", `N:${esc(c.last)};${esc(c.first)};;;`, `FN:${esc([c.first, c.last].filter(Boolean).join(" ") || c.org)}`];
  if (c.org) L.push(`ORG:${esc(c.org)}`);
  if (c.title) L.push(`TITLE:${esc(c.title)}`);
  if (c.mobile) L.push(`TEL;TYPE=CELL:${c.mobile.trim()}`);
  if (c.phone) L.push(`TEL;TYPE=WORK,VOICE:${c.phone.trim()}`);
  if (c.email) L.push(`EMAIL;TYPE=INTERNET:${c.email.trim()}`);
  if (c.url) L.push(`URL:${c.url.trim()}`);
  if (c.street || c.city || c.zip || c.country) L.push(`ADR;TYPE=WORK:;;${esc(c.street)};${esc(c.city)};;${esc(c.zip)};${esc(c.country)}`);
  if (c.note) L.push(`NOTE:${esc(c.note)}`);
  L.push("END:VCARD");
  return L.join("\r\n");
}

/** MECARD is shorter, so it makes a less dense code; supported by most Android and iOS camera apps. */
export function mecard(c: Contact): string {
  const e = (s: string) => s.replace(/([\\;,:"])/g, "\\$1");
  const parts = [`N:${e(c.last)},${e(c.first)}`];
  if (c.org) parts.push(`ORG:${e(c.org)}`);
  for (const t of [c.mobile, c.phone]) if (t) parts.push(`TEL:${t.trim()}`);
  if (c.email) parts.push(`EMAIL:${c.email.trim()}`);
  if (c.url) parts.push(`URL:${e(c.url.trim())}`);
  const adr = [c.street, c.zip, c.city, c.country].filter(Boolean).join(", ");
  if (adr) parts.push(`ADR:${e(adr)}`);
  if (c.note) parts.push(`NOTE:${e(c.note)}`);
  return `MECARD:${parts.join(";")};;`;
}
