import { TEXT_OPS } from "./text";
import type { Op } from "./types";

export const OPS: Record<string, Op> = { ...TEXT_OPS };
export type OpId = keyof typeof OPS;
