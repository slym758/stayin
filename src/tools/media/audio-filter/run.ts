import { filter } from "../_lib/dsp";
import { audioRun } from "../_lib/audioRun";

export default audioRun<{ kind: "low" | "high"; cutoff: number }>({ kind: "low", cutoff: 1000 }, "-filtered", (ch, r, o) => filter(ch, r, o.kind, o.cutoff));
