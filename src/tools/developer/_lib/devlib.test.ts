import { describe, expect, it } from "vitest";
import { ipv4, ipv6Compressed, ipv6Expanded, ipv6Kind, parseCidr, parseIPv4, parseIPv6, rangeToCidrs, splitSubnet, subnet } from "./net";
import { describeCron, nextRuns, parseCron } from "./cron";

describe("ipv4", () => {
  it("computes a subnet", () => {
    const c = parseCidr("192.168.1.77/26")!;
    const s = subnet(c.ip, c.prefix);
    expect([ipv4(s.network), ipv4(s.broadcast), ipv4(s.mask), ipv4(s.first), ipv4(s.last), s.usable, s.private]).toEqual(["192.168.1.64", "192.168.1.127", "255.255.255.192", "192.168.1.65", "192.168.1.126", 62, "private"]);
    expect(parseCidr("10.0.0.1 255.255.0.0")).toEqual({ ip: parseIPv4("10.0.0.1"), prefix: 16 });
    expect(parseIPv4("256.1.1.1")).toBeNull();
  });
  it("splits and covers ranges", () => {
    expect(splitSubnet(parseIPv4("10.0.0.0")!, 24, 26).map((s) => `${ipv4(s.network)}/${s.prefix}`)).toEqual(["10.0.0.0/26", "10.0.0.64/26", "10.0.0.128/26", "10.0.0.192/26"]);
    expect(rangeToCidrs(parseIPv4("10.0.0.1")!, parseIPv4("10.0.0.10")!)).toEqual(["10.0.0.1/32", "10.0.0.2/31", "10.0.0.4/30", "10.0.0.8/31", "10.0.0.10/32"]);
    expect(rangeToCidrs(0, 0xffffffff)).toEqual(["0.0.0.0/0"]);
  });
});
describe("ipv6", () => {
  it("expands and compresses", () => {
    const n = parseIPv6("2001:db8::1")!;
    expect(ipv6Expanded(n)).toBe("2001:0db8:0000:0000:0000:0000:0000:0001");
    expect(ipv6Compressed(parseIPv6("2001:0db8:0:0:1:0:0:1")!)).toBe("2001:db8::1:0:0:1");
    expect(ipv6Compressed(parseIPv6("::ffff:192.0.2.1")!)).toBe("::ffff:c000:201");
    expect(ipv6Kind(parseIPv6("fe80::1")!)).toBe("link-local");
    expect(parseIPv6("1::2::3")).toBeNull();
  });
});
describe("cron", () => {
  it("finds next runs", () => {
    const c = parseCron("30 9 * * 1-5");
    const runs = nextRuns(c, new Date(2026, 0, 2, 10, 0), 3); // Fri 2 Jan 2026 10:00
    expect(runs.map((d) => `${d.getDate()} ${d.getHours()}:${d.getMinutes()}`)).toEqual(["5 9:30", "6 9:30", "7 9:30"]);
    expect(nextRuns(parseCron("@hourly"), new Date(2026, 0, 1, 10, 5), 1)[0].getHours()).toBe(11);
    expect(nextRuns(parseCron("*/15 * * * *"), new Date(2026, 0, 1, 10, 5), 2).map((d) => d.getMinutes())).toEqual([15, 30]);
  });
  it("describes and rejects", () => {
    expect(describeCron(parseCron("30 9 * * 1-5"), "en")).toBe("At 09:30, on weekdays.");
    expect(describeCron(parseCron("*/5 * * * *"), "tr")).toBe("Her 5 dakikada bir.");
    expect(() => parseCron("61 * * * *")).toThrow();
    expect(() => parseCron("* * *")).toThrow();
  });
});
