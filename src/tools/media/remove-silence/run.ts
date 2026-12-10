import { removeSilence } from "../_lib/dsp";
import { audioRun } from "../_lib/audioRun";

export default audioRun({ threshold: -45, min: 0.6, pad: 0.15 }, "-nosilence", (ch, rate, o) => removeSilence(ch, rate, o.threshold, o.min, o.pad));
