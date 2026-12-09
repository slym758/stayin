import { textRun } from "@/core/text-run";
import { processLines, type LineOptions } from "./lines";

export default textRun<LineOptions>({ trim: true, dropEmpty: true, dedupe: true, ignoreCase: false, sort: "az" }, (t, o) => processLines(t, o));
