import { swapChannels } from "../_lib/dsp";
import { audioRun } from "../_lib/audioRun";

export default audioRun({}, "-swapped", (ch) => swapChannels(ch));
