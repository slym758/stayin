import { applyGain, dbToGain } from "../_lib/dsp";
import { audioRun } from "../_lib/audioRun";

export default audioRun({ db: 6 }, "-volume", (ch, _r, o) => applyGain(ch, dbToGain(o.db)));
