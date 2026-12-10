import { normalize } from "../_lib/dsp";
import { audioRun } from "../_lib/audioRun";

export default audioRun({ target: -1 }, "-normalized", (ch, _r, o) => normalize(ch, o.target));
