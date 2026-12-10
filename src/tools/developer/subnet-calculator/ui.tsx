"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { Box, ErrorNote, ResultRows, TextInput } from "@/components/tool/Panels";
import { NumberField } from "@/components/tool/controls";
import { ipv4, parseCidr, splitSubnet, subnet } from "../_lib/net";

const KIND: Record<string, { tr: string; en: string }> = {
  private: { tr: "Özel ağ (RFC 1918)", en: "Private (RFC 1918)" },
  public: { tr: "Genel (internet)", en: "Public" },
  loopback: { tr: "Geri döngü", en: "Loopback" },
  "link-local": { tr: "Yerel bağlantı", en: "Link-local" },
  cgnat: { tr: "Taşıyıcı NAT (CGNAT)", en: "Carrier-grade NAT" },
  multicast: { tr: "Çok noktaya yayın", en: "Multicast" },
  documentation: { tr: "Belgeleme örneği", en: "Documentation" },
  reserved: { tr: "Ayrılmış", en: "Reserved" },
  "this-network": { tr: "Bu ağ", en: "This network" },
};
const bin = (n: number) => [24, 16, 8, 0].map((s) => ((n >>> s) & 255).toString(2).padStart(8, "0")).join(".");

export default function SubnetCalculator() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [input, setInput] = useState("192.168.10.77/26");
  const [split, setSplit] = useState(28);
  const c = useMemo(() => parseCidr(input), [input]);
  const s = c && subnet(c.ip, c.prefix);
  const nf = new Intl.NumberFormat(locale);
  const subs = s && split > s.prefix ? splitSubnet(s.network, s.prefix, split, 256) : [];

  return (
    <div className="space-y-4">
      <TextInput label={tr ? "IP adresi ve önek (CIDR) ya da maske" : "IP address with prefix (CIDR) or mask"} value={input} onChange={setInput} invalid={!c} placeholder="10.0.0.1/24 · 10.0.0.1 255.255.255.0" />
      {!c && <ErrorNote>{tr ? "Geçerli bir IPv4 adresi yaz: 192.168.1.10/24 ya da 192.168.1.10 255.255.255.0" : "Enter a valid IPv4: 192.168.1.10/24 or 192.168.1.10 255.255.255.0"}</ErrorNote>}
      {s && c && (
        <>
          <Box>
            <ResultRows
              rows={[
                [tr ? "Ağ adresi" : "Network", `${ipv4(s.network)}/${s.prefix}`],
                [tr ? "Yayın adresi" : "Broadcast", ipv4(s.broadcast)],
                [tr ? "Alt ağ maskesi" : "Subnet mask", ipv4(s.mask)],
                [tr ? "Joker maske" : "Wildcard mask", ipv4(s.wildcard)],
                [tr ? "İlk kullanılabilir" : "First usable", ipv4(s.first)],
                [tr ? "Son kullanılabilir" : "Last usable", ipv4(s.last)],
                [tr ? "Kullanılabilir adres" : "Usable hosts", nf.format(s.usable)],
                [tr ? "Toplam adres" : "Total addresses", nf.format(s.total)],
                [tr ? "Sınıf" : "Class", s.cls],
                [tr ? "Tür" : "Type", KIND[s.private]?.[locale] ?? s.private],
                [tr ? "IP (ikili)" : "IP (binary)", bin(c.ip)],
                [tr ? "Maske (ikili)" : "Mask (binary)", bin(s.mask)],
                [tr ? "IP (onaltılık)" : "IP (hex)", "0x" + c.ip.toString(16).toUpperCase().padStart(8, "0")],
                [tr ? "Ters DNS" : "Reverse DNS", ipv4(c.ip).split(".").reverse().join(".") + ".in-addr.arpa"],
              ]}
            />
          </Box>
          <Box title={tr ? "Alt ağlara böl" : "Split into subnets"}>
            <div className="max-w-xs"><NumberField label={tr ? "Yeni önek (/)" : "New prefix (/)"} value={split} min={s.prefix} max={32} onChange={setSplit} /></div>
            {subs.length > 0 && (
              <div className="mt-3 max-h-96 overflow-auto">
                <p className="text-graphite mb-2 text-sm">{tr ? `${nf.format(2 ** (split - s.prefix))} alt ağ, her birinde ${nf.format(subs[0].usable)} kullanılabilir adres` : `${nf.format(2 ** (split - s.prefix))} subnets, ${nf.format(subs[0].usable)} usable hosts each`}{subs.length < 2 ** (split - s.prefix) ? (tr ? " (ilk 256 gösteriliyor)" : " (first 256 shown)") : ""}</p>
                <table className="w-full text-left font-mono text-sm">
                  <thead className="text-graphite"><tr><th className="pe-3">{tr ? "Ağ" : "Network"}</th><th className="pe-3">{tr ? "Aralık" : "Range"}</th><th>{tr ? "Yayın" : "Broadcast"}</th></tr></thead>
                  <tbody>{subs.map((x) => <tr key={x.network} className="border-t border-ink/15"><td className="py-1 pe-3">{ipv4(x.network)}/{x.prefix}</td><td className="pe-3">{ipv4(x.first)} – {ipv4(x.last)}</td><td>{ipv4(x.broadcast)}</td></tr>)}</tbody>
                </table>
              </div>
            )}
          </Box>
        </>
      )}
    </div>
  );
}
