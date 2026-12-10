"use client";

import { useState } from "react";

/** Object state with a typed per-key setter: `set("blur")(4)`. */
export function useOpts<O extends object>(initial: O) {
  const [o, setO] = useState<O>(initial);
  const set = <K extends keyof O>(k: K) => (v: O[K]) => setO((p) => ({ ...p, [k]: v }));
  return { o, setO, set };
}
