import { resample } from "../_lib/dsp";
import { audioRun } from "../_lib/audioRun";

/** Tape-style speed change: pitch moves with tempo. */
export default audioRun({ speed: 1.25 }, "-speed", (ch, _r, o) => resample(ch, o.speed));
