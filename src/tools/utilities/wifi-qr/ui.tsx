"use client";

import { useI18n } from "@/i18n/client";
import { QrBox } from "../_lib/QrBox";
import { WifiFields, useWifi } from "../_lib/WifiFields";

export default function WifiQr() {
  const tr = useI18n().locale === "tr";
  const wifi = useWifi();
  return (
    <QrBox payload={wifi.payload} file="wifi-qr" empty={tr ? "Ağ adını yaz" : "Enter the network name"}>
      <WifiFields {...wifi} />
      <p className="text-graphite text-sm">{tr ? "Kodu yazdırıp kafede, ofiste ya da misafir odasında asabilirsin; misafirler şifreyi yazmadan kamerayla okutup bağlanır. Şifre bu sayfadan hiçbir yere gönderilmez." : "Print it for a café, office or guest room; guests scan with their camera and join without typing the password. The password never leaves this page."}</p>
    </QrBox>
  );
}
