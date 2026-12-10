"use client";

import { CalcTool } from "@/components/tool/CalcTool";
import { CALCS } from "@/calc/dates";

export default function Ui() {
  return <CalcTool calc={CALCS["date-format-converter"]} />;
}
