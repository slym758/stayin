import { textRun } from "@/core/text-run";
import { defaults, type Op } from "./types";

/** The chain step for an op: same function as the page, English locale rules. */
export function opRun(op: Op) {
  return textRun(defaults(op), (t, o) => op.fn(t, o, "en"), op.out?.type);
}
