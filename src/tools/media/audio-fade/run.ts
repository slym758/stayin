import { fade } from "../_lib/dsp";
import { audioRun } from "../_lib/audioRun";

export default audioRun({ fadeIn: 2, fadeOut: 3, curve: "exp" as "linear" | "exp" }, "-fade", (ch, rate, o) => fade(ch, rate, o.fadeIn, o.fadeOut, o.curve));
