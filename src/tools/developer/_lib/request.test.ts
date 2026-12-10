import { describe, expect, it } from "vitest";
import { LANGS, parseCurl, shellWords, toCode } from "./request";

describe("curl parsing", () => {
  it("splits shell words", () => {
    expect(shellWords(`curl 'a b' "c \\"d\\"" e\\ f $'g\\nh'`)).toEqual(["curl", "a b", 'c "d"', "e f", "g\nh"]);
  });
  it("parses a typical API call", () => {
    const r = parseCurl(`curl -X POST https://api.example.com/v1/users \\\n  -H 'Content-Type: application/json' \\\n  -H "Authorization: Bearer abc" \\\n  -d '{"name":"Ayşe"}'`);
    expect(r).toMatchObject({ method: "POST", url: "https://api.example.com/v1/users", body: '{"name":"Ayşe"}' });
    expect(r.headers).toEqual([["Content-Type", "application/json"], ["Authorization", "Bearer abc"]]);
  });
  it("defaults, -G and --json", () => {
    expect(parseCurl("curl example.com").method).toBe("GET");
    expect(parseCurl("curl -d a=1 x.io").headers[0][1]).toBe("application/x-www-form-urlencoded");
    expect(parseCurl("curl -G -d q=1 -d p=2 https://x.io/s").url).toBe("https://x.io/s?q=1&p=2");
    expect(parseCurl(`curl --json '{"a":1}' https://x.io`).method).toBe("POST");
  });
  it("renders every language", () => {
    const r = parseCurl(`curl -u me:pw -H 'Content-Type: application/json' -d '{"a":[1,true,null]}' https://x.io`);
    for (const l of LANGS) expect(toCode(r, l).length).toBeGreaterThan(20);
    expect(toCode(r, "python")).toContain('json={\n    "a": [\n        1,\n        True,\n        None,\n    ],\n}');
    expect(toCode(r, "python")).toContain('auth=("me", "pw")');
    expect(toCode(r, "fetch")).toContain("Basic bWU6cHc=");
  });
});
