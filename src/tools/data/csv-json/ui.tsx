"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/i18n/client";
import { TextTool } from "@/components/tool/TextTool";
import { Choice, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import { convert, type Direction } from "./run";

const copy = {
  tr: { direction: "Yön", header: "İlk satır başlık", types: "Sayı ve true/false'u tanı", invalid: "Geçersiz JSON", csv: "ad;şehir;yaş\nAyşe;İzmir;34\nMert;\"Ankara; Çankaya\";29" },
  en: { direction: "Direction", header: "First row is a header", types: "Detect numbers and true/false", invalid: "Invalid JSON", csv: "name,city,age\nAyşe,Izmir,34\nMert,\"Ankara, TR\",29" },
};

export default function CsvJson({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [direction, setDirection] = useState<Direction>("csv-json");
  const [header, setHeader] = useState(true);
  const [types, setTypes] = useState(true);
  const transform = useCallback(
    (t: string) => {
      try {
        return convert(t, { direction, header, types });
      } catch (e) {
        throw new Error(e instanceof SyntaxError ? c.invalid : String(e));
      }
    },
    [direction, header, types, c.invalid],
  );
  const json = direction === "csv-json";
  return (
    <TextTool
      key={direction}
      toolId={toolId}
      sample={json ? c.csv : '[{"name":"Ayşe","age":34},{"name":"Mert","age":29}]'}
      transform={transform}
      inputLabel={json ? "CSV" : "JSON"}
      outputLabel={json ? "JSON" : "CSV"}
      outputName={json ? "data.json" : "data.csv"}
      outputType={json ? "application/json" : "text/csv"}
      controls={
        <>
          <Choice label={c.direction} value={direction} onChange={setDirection} options={[{ value: "csv-json", label: "CSV → JSON" }, { value: "json-csv", label: "JSON → CSV" }]} />
          {json && <Toggle label={c.header} checked={header} onChange={setHeader} />}
          {json && <Toggle label={c.types} checked={types} onChange={setTypes} />}
        </>
      }
    />
  );
}
