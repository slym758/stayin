import { textRun } from "@/core/text-run";
import { convertCase, type CaseMode } from "./convert";

export default textRun<{ mode: CaseMode; locale: string }>({ mode: "upper", locale: "en" }, (t, o) => convertCase(t, o.mode, o.locale));
