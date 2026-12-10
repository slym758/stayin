import { reverse } from "../_lib/dsp";
import { audioRun } from "../_lib/audioRun";

export default audioRun({}, "-reversed", (ch) => reverse(ch));
