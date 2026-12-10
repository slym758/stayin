"use client";

import { CalcTool } from "@/components/tool/CalcTool";
import { CALCS } from "@/calc/math";

export default function Ui() {
  return <CalcTool calc={CALCS["statistics-calculator"]} />;
}
