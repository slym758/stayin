import { decodeBase64 } from "../base64/codec";

export interface DecodedJwt {
  header: Record<string, unknown>;
  payload: Record<string, unknown>;
  signature: string;
}

export function decodeJwt(token: string): DecodedJwt {
  const parts = token.trim().replace(/^Bearer\s+/i, "").split(".");
  if (parts.length < 2) throw new Error("format");
  return {
    header: JSON.parse(decodeBase64(parts[0])),
    payload: JSON.parse(decodeBase64(parts[1])),
    signature: parts[2] ?? "",
  };
}

/** Seconds-since-epoch claims (exp, iat, nbf) → Date. */
export function claimDate(value: unknown): Date | null {
  return typeof value === "number" && Number.isFinite(value) ? new Date(value * 1000) : null;
}
