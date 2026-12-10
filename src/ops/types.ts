import type { Localized } from "@/i18n/config";

export type Values = Record<string, string | number | boolean>;

export type OpParam =
  | { key: string; kind: "choice"; label: Localized; default: string; options: { value: string; label: Localized | string }[] }
  | { key: string; kind: "toggle"; label: Localized; default: boolean }
  | { key: string; kind: "text"; label: Localized; default: string; mono?: boolean }
  | { key: string; kind: "number"; label: Localized; default: number; min?: number; max?: number };

/**
 * A pure text → text operation. One definition drives the tool's page
 * (controls built from params), its chain step and its unit tests.
 */
export interface Op {
  params?: OpParam[];
  sample: Localized;
  /** Throw an Error to show a message instead of output. */
  fn: (text: string, p: Values, locale: string) => string;
  mono?: boolean;
  /** The sample is deliberately invalid (it demonstrates an error message). */
  sampleFails?: boolean;
  out?: { name: string; type: string };
}

export const defaults = (op: Op): Values => Object.fromEntries((op.params ?? []).map((p) => [p.key, p.default]));
