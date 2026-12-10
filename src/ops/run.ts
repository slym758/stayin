import { textRun } from "@/core/text-run";
import { OPS } from ".";
import { defaults } from "./types";

/** The chain step for an op: same function as the page, English locale rules. */
export function opRun(id: string) {
  const op = OPS[id];
  return textRun(defaults(op), (t, o) => op.fn(t, o, "en"), op.out?.type);
}
