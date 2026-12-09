import { textRun } from "@/core/text-run";
import { decodeBase64, encodeBase64 } from "./codec";

export default textRun<{ mode: "encode" | "decode"; url: boolean }>({ mode: "encode", url: false }, (t, o) => (o.mode === "encode" ? encodeBase64(t, o.url) : decodeBase64(t)));
