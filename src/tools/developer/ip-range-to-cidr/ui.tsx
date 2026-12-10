"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { ErrorNote, Output, TextInput } from "@/components/tool/Panels";
import { parseCidr, parseIPv4, rangeToCidrs, subnet, ipv4 } from "../_lib/net";

export default function IpRangeToCidr() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [from, setFrom] = useState("10.0.0.1");
  const [to, setTo] = useState("10.0.0.130");
  const [cidr, setCidr] = useState("172.16.4.0/22");
  const a = parseIPv4(from), b = parseIPv4(to);
  const cidrs = useMemo(() => (a !== null && b !== null && a <= b ? rangeToCidrs(a, b) : null), [a, b]);
  const c = parseCidr(cidr);
  const s = c && subnet(c.ip, c.prefix);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold">{tr ? "Aralıktan CIDR bloklarına" : "Range to CIDR blocks"}</h2>
        <div className="grid grid-cols-2 gap-3">
          <TextInput label={tr ? "Başlangıç IP" : "Start IP"} value={from} onChange={setFrom} invalid={a === null} />
          <TextInput label={tr ? "Bitiş IP" : "End IP"} value={to} onChange={setTo} invalid={b === null} />
        </div>
        {cidrs === null ? (
          <ErrorNote>{tr ? "İki geçerli IPv4 adresi yaz; başlangıç bitişten büyük olmamalı." : "Enter two valid IPv4 addresses with start ≤ end."}</ErrorNote>
        ) : (
          <Output label={tr ? `${cidrs.length} blok` : `${cidrs.length} block${cidrs.length === 1 ? "" : "s"}`} value={cidrs.join("\n")} rows={10} />
        )}
      </section>
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold">{tr ? "CIDR'den aralığa" : "CIDR to range"}</h2>
        <TextInput label="CIDR" value={cidr} onChange={setCidr} invalid={!c} />
        {s ? (
          <Output label={tr ? "Aralık" : "Range"} value={`${ipv4(s.network)} - ${ipv4(s.broadcast)}\n${tr ? "Adres sayısı" : "Addresses"}: ${s.total.toLocaleString(locale)}`} rows={3} />
        ) : (
          <ErrorNote>{tr ? "Örnek: 172.16.4.0/22" : "Example: 172.16.4.0/22"}</ErrorNote>
        )}
      </section>
    </div>
  );
}
