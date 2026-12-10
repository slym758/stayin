/** IPv4 / IPv6 arithmetic with plain numbers (v4) and BigInt (v6). */

export function parseIPv4(s: string): number | null {
  const m = s.trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!m) return null;
  const parts = m.slice(1).map(Number);
  if (parts.some((p) => p > 255)) return null;
  return ((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3];
}
export const ipv4 = (n: number) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join(".");
export const maskOf = (prefix: number) => (prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0);

export interface Subnet {
  network: number;
  broadcast: number;
  prefix: number;
  mask: number;
  wildcard: number;
  first: number;
  last: number;
  total: number;
  usable: number;
  cls: string;
  private: string;
}

/** "192.168.1.10/24", "10.0.0.1 255.255.0.0" or a bare address (treated as /32). */
export function parseCidr(input: string): { ip: number; prefix: number } | null {
  const s = input.trim();
  const [a, b] = s.split(/\s*\/\s*|\s+/);
  const ip = parseIPv4(a ?? "");
  if (ip === null) return null;
  if (b === undefined || b === "") return { ip, prefix: 32 };
  if (/^\d{1,2}$/.test(b) && Number(b) <= 32) return { ip, prefix: Number(b) };
  const m = parseIPv4(b);
  if (m === null) return null;
  const bits = m.toString(2).padStart(32, "0");
  if (!/^1*0*$/.test(bits)) return null;
  return { ip, prefix: bits.indexOf("0") < 0 ? 32 : bits.indexOf("0") };
}

export function subnet(ip: number, prefix: number): Subnet {
  const mask = maskOf(prefix);
  const network = (ip & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const total = 2 ** (32 - prefix);
  const usable = prefix >= 31 ? total : total - 2;
  const first = prefix >= 31 ? network : network + 1;
  const last = prefix >= 31 ? broadcast : broadcast - 1;
  const o = ip >>> 24;
  const cls = o < 128 ? "A" : o < 192 ? "B" : o < 224 ? "C" : o < 240 ? "D (multicast)" : "E";
  return { network, broadcast, prefix, mask, wildcard: ~mask >>> 0, first, last, total, usable, cls, private: rangeKind(ip) };
}

const RANGES: [string, number, string][] = [
  ["10.0.0.0", 8, "private"], ["172.16.0.0", 12, "private"], ["192.168.0.0", 16, "private"], ["127.0.0.0", 8, "loopback"],
  ["169.254.0.0", 16, "link-local"], ["100.64.0.0", 10, "cgnat"], ["224.0.0.0", 4, "multicast"], ["0.0.0.0", 8, "this-network"],
  ["192.0.2.0", 24, "documentation"], ["198.51.100.0", 24, "documentation"], ["203.0.113.0", 24, "documentation"], ["240.0.0.0", 4, "reserved"],
];
export function rangeKind(ip: number): string {
  for (const [net, p, kind] of RANGES) if (((ip & maskOf(p)) >>> 0) === parseIPv4(net)) return kind;
  return "public";
}

/** Split a network into 2^k equal subnets of the new prefix. */
export function splitSubnet(network: number, prefix: number, newPrefix: number, limit = 4096): Subnet[] {
  if (newPrefix < prefix || newPrefix > 32) return [];
  const count = Math.min(2 ** (newPrefix - prefix), limit);
  const size = 2 ** (32 - newPrefix);
  return Array.from({ length: count }, (_, i) => subnet(network + i * size, newPrefix));
}

/** The smallest list of CIDR blocks that exactly covers [start, end]. */
export function rangeToCidrs(start: number, end: number): string[] {
  const out: string[] = [];
  let cur = start;
  while (cur <= end) {
    let size = 32;
    while (size > 0) {
      const p = size - 1;
      const m = maskOf(p);
      if (((cur & m) >>> 0) !== cur || cur + 2 ** (32 - p) - 1 > end) break;
      size = p;
    }
    out.push(`${ipv4(cur)}/${size}`);
    cur += 2 ** (32 - size);
    if (cur > 0xffffffff) break;
  }
  return out;
}

/* ---------- IPv6 ---------- */

// BigInt() instead of 123n literals: the project targets ES2017.
const B = BigInt;

export function parseIPv6(s: string): bigint | null {
  let str = s.trim().replace(/^\[|\]$/g, "").replace(/%.*$/, "");
  const v4 = str.match(/(\d+\.\d+\.\d+\.\d+)$/);
  if (v4) {
    const n = parseIPv4(v4[1]);
    if (n === null) return null;
    str = str.slice(0, -v4[1].length) + `${(n >>> 16).toString(16)}:${(n & 0xffff).toString(16)}`;
  }
  const halves = str.split("::");
  if (halves.length > 2) return null;
  const head = halves[0] ? halves[0].split(":") : [];
  const tail = halves.length === 2 && halves[1] ? halves[1].split(":") : [];
  const missing = 8 - head.length - tail.length;
  if ((halves.length === 1 && missing !== 0) || missing < 0) return null;
  const groups = [...head, ...Array(halves.length === 2 ? missing : 0).fill("0"), ...tail];
  if (groups.length !== 8 || groups.some((g) => !/^[0-9a-f]{1,4}$/i.test(g))) return null;
  return groups.reduce((acc, g) => (acc << B(16)) + BigInt(parseInt(g, 16)), B(0));
}
export function ipv6Expanded(n: bigint): string {
  return Array.from({ length: 8 }, (_, i) => ((n >> BigInt(112 - i * 16)) & B(0xffff)).toString(16).padStart(4, "0")).join(":");
}
/** RFC 5952 canonical form: lowercase, leading zeros dropped, longest zero run (≥2) as "::". */
export function ipv6Compressed(n: bigint): string {
  const g = Array.from({ length: 8 }, (_, i) => ((n >> BigInt(112 - i * 16)) & B(0xffff)).toString(16));
  let best = -1, bestLen = 0;
  for (let i = 0; i < 8; ) {
    if (g[i] !== "0") { i++; continue; }
    let j = i;
    while (j < 8 && g[j] === "0") j++;
    if (j - i > bestLen && j - i >= 2) { best = i; bestLen = j - i; }
    i = j;
  }
  if (best < 0) return g.join(":");
  return `${g.slice(0, best).join(":")}::${g.slice(best + bestLen).join(":")}`;
}
export function ipv6Kind(n: bigint): string {
  const top = n >> B(112);
  if (n === B(0)) return "unspecified";
  if (n === B(1)) return "loopback";
  if (n >> B(32) === B(0xffff)) return "ipv4-mapped";
  if ((top & B(0xffc0)) === B(0xfe80)) return "link-local";
  if ((top & B(0xfe00)) === B(0xfc00)) return "unique-local";
  if ((top & B(0xff00)) === B(0xff00)) return "multicast";
  if (n >> B(96) === B(0x20010db8)) return "documentation";
  if ((top & B(0xe000)) === B(0x2000)) return "global-unicast";
  return "reserved";
}
export const V6_MASK = (prefix: number) => (prefix === 0 ? B(0) : ((B(1) << B(128)) - B(1)) ^ ((B(1) << BigInt(128 - prefix)) - B(1)));
