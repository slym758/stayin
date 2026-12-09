import { expect, it } from "vitest";
import { wifiPayload } from "./wifi";

it("escapes special characters", () => {
  expect(wifiPayload("Ev;Ağı", 'p:a"ss', "WPA")).toBe(String.raw`WIFI:T:WPA;S:Ev\;Ağı;P:p\:a\"ss;;`);
  expect(wifiPayload("Cafe", "", "nopass")).toBe("WIFI:T:nopass;S:Cafe;;");
});
