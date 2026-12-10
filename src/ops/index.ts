// Every op module, merged. Only for tests and tooling: pages import their own module
// so a page never ships another module's code (some pull in large libraries).
import { OPS as CODE } from "./code";
import { OPS as YAML } from "./yaml";
import { OPS as DATA } from "./data";
import { OPS as DEV } from "./dev";
import { OPS as SQL } from "./sql";
import { OPS as TEXT } from "./text";
import type { Op } from "./types";

export const ALL_OPS: Record<string, Op> = { ...TEXT, ...DEV, ...CODE, ...DATA, ...YAML, ...SQL };
