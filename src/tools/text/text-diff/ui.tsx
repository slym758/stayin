"use client";

import { DiffTool } from "@/components/tool/DiffTool";
import { useI18n } from "@/i18n/client";

export default function Ui() {
  const tr = useI18n().locale === "tr";
  return (
    <DiffTool
      mono={false}
      defaultBy="word"
      sampleA={tr ? "Toplantı salı günü saat 14.00'te yapılacak.\nKatılım zorunludur." : "The meeting is on Tuesday at 2pm.\nAttendance is required."}
      sampleB={tr ? "Toplantı çarşamba günü saat 15.00'te yapılacak.\nKatılım zorunludur.\nGündem ekte." : "The meeting is on Wednesday at 3pm.\nAttendance is required.\nAgenda attached."}
    />
  );
}
