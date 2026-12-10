"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { Choice, TextField, Toggle } from "@/components/tool/controls";
import { wifiPayload } from "../qr-generator/wifi";

type Sec = "WPA" | "WEP" | "nopass";

export function useWifi() {
  const [ssid, setSsid] = useState("");
  const [password, setPassword] = useState("");
  const [security, setSecurity] = useState<Sec>("WPA");
  const [hidden, setHidden] = useState(false);
  return { ssid, setSsid, password, setPassword, security, setSecurity, hidden, setHidden, payload: ssid ? wifiPayload(ssid, password, security, hidden) : "" };
}

export function WifiFields(w: ReturnType<typeof useWifi>) {
  const tr = useI18n().locale === "tr";
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <TextField label={tr ? "Ağ adı (SSID)" : "Network name (SSID)"} value={w.ssid} onChange={w.setSsid} />
      {w.security !== "nopass" && <TextField label={tr ? "Şifre" : "Password"} value={w.password} onChange={w.setPassword} />}
      <Choice label={tr ? "Güvenlik" : "Security"} value={w.security} onChange={w.setSecurity} options={[{ value: "WPA", label: "WPA/WPA2/WPA3" }, { value: "WEP", label: "WEP" }, { value: "nopass", label: tr ? "Açık" : "Open" }]} />
      <Toggle label={tr ? "Gizli ağ" : "Hidden network"} checked={w.hidden} onChange={w.setHidden} />
    </div>
  );
}
