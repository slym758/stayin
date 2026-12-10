import { toMono } from "../_lib/dsp";
import { audioRun } from "../_lib/audioRun";

export default audioRun({}, "-mono", (ch) => toMono(ch));
