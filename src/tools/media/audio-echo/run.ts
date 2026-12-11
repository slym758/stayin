import { echo } from "../_lib/dsp";
import { audioRun } from "../_lib/audioRun";

export default audioRun({ delay: 0.3, decay: 0.45 }, "-echo", (ch, r, o) => echo(ch, r, o.delay, o.decay));
