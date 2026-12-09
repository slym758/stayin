const esc = (s: string) => s.replace(/([\;,:"])/g, "\\$1");

/** The WIFI: payload phone cameras understand. */
export function wifiPayload(ssid: string, password: string, security: "WPA" | "WEP" | "nopass", hidden = false): string {
  return `WIFI:T:${security};S:${esc(ssid)};${security === "nopass" ? "" : `P:${esc(password)};`}${hidden ? "H:true;" : ""};`;
}
