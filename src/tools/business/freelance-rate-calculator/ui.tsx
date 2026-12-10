"use client";

import { CalcTool } from "@/components/tool/CalcTool";
import { CALCS } from "@/calc/business";

export default function Ui() {
  return <CalcTool calc={CALCS["freelance-rate-calculator"]} />;
}
