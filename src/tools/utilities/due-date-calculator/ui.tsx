"use client";

import { CalcTool } from "@/components/tool/CalcTool";
import { CALCS } from "@/calc/health";

export default function Ui() {
  return <CalcTool calc={CALCS["due-date-calculator"]} />;
}
