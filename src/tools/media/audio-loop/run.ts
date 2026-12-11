import { loop } from "../_lib/dsp";
import { audioRun } from "../_lib/audioRun";

export default audioRun({ times: 3 }, "-loop", (ch, _r, o) => loop(ch, o.times));
