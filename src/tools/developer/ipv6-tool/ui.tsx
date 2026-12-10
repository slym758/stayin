"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { Box, ErrorNote, ResultRows, TextInput } from "@/components/tool/Panels";
import { ipv4, ipv6Compressed, ipv6Expanded, ipv6Kind, parseIPv6, V6_MASK } from "../_lib/net";

const KIND: Record<string, { tr: string; en: string }> = {
  unspecified: { tr: "Belirtilmemiş (::)", en: "Unspecified (::)" },
  loopback: { tr: "Geri döngü (::1)", en: "Loopback (::1)" },
  "ipv4-mapped": { tr: "IPv4 eşlemeli", en: "IPv4-mapped" },
  "link-local": { tr: "Yerel bağlantı (fe80::/10)", en: "Link-local (fe80::/10)" },
  "unique-local": { tr: "Benzersiz yerel (fc00::/7)", en: "Unique local (fc00::/7)" },
  multicast: { tr: "Çok noktaya yayın (ff00::/8)", en: "Multicast (ff00::/8)" },
  documentation: { tr: "Belgeleme (2001:db8::/32)", en: "Documentation (2001:db8::/32)" },
  "global-unicast": { tr: "Genel tekil yayın (2000::/3)", en: "Global unicast (2000::/3)" },
  reserved: { tr: "Ayrılmış", en: "Reserved" },
};

export default function Ipv6Tool() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [input, setInput] = useState("2001:db8:0:0:8a2e:0370:7334::/64");
  const [addr, pre] = input.trim().split("/");
  const n = parseIPv6(addr ?? "");
  const prefix = pre === undefined || pre === "" ? 128 : Number(pre);
  const okPrefix = Number.isInteger(prefix) && prefix >= 0 && prefix <= 128;
  const B = BigInt;
  const mask = okPrefix ? V6_MASK(prefix) : B(0);
  const net = n !== null ? n & mask : null;
  const last = net !== null ? net | (((B(1) << B(128)) - B(1)) ^ mask) : null;
  const count = okPrefix ? B(2) ** B(128 - prefix) : B(0);
  const expanded = n !== null ? ipv6Expanded(n) : "";
  const nibbles = expanded.replace(/:/g, "").split("").reverse().join(".") + ".ip6.arpa";

  return (
    <div className="space-y-4">
      <TextInput label={tr ? "IPv6 adresi (isteğe bağlı /önek)" : "IPv6 address (optional /prefix)"} value={input} onChange={setInput} invalid={n === null || !okPrefix} placeholder="fe80::1/64" />
      {(n === null || !okPrefix) && <ErrorNote>{tr ? "Geçerli bir IPv6 adresi yaz (örnek: 2001:db8::1/64)." : "Enter a valid IPv6 address (e.g. 2001:db8::1/64)."}</ErrorNote>}
      {n !== null && okPrefix && net !== null && last !== null && (
        <Box>
          <ResultRows
            rows={[
              [tr ? "Kısaltılmış (RFC 5952)" : "Compressed (RFC 5952)", ipv6Compressed(n)],
              [tr ? "Tam yazım" : "Expanded", expanded],
              [tr ? "Tür" : "Type", KIND[ipv6Kind(n)][locale]],
              [tr ? "Ağ" : "Network", `${ipv6Compressed(net)}/${prefix}`],
              [tr ? "İlk adres" : "First address", ipv6Compressed(net)],
              [tr ? "Son adres" : "Last address", ipv6Compressed(last)],
              [tr ? "Adres sayısı" : "Addresses", prefix >= 64 ? count.toLocaleString(locale) : `2^${128 - prefix}`],
              [tr ? "/64 alt ağ sayısı" : "/64 subnets", prefix <= 64 ? (B(2) ** B(64 - prefix)).toLocaleString(locale) : "—"],
              ["IPv4", ipv6Kind(n) === "ipv4-mapped" ? ipv4(Number(n & B(0xffffffff))) : undefined],
              [tr ? "Ters DNS" : "Reverse DNS", nibbles],
              [tr ? "Tam sayı" : "Integer", n.toString()],
            ]}
          />
        </Box>
      )}
    </div>
  );
}
