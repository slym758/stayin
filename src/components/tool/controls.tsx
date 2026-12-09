"use client";

import { useId } from "react";

/** Labeled slider with a live value readout. */
export function Slider(props: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  display?: (v: number) => string;
  onChange: (v: number) => void;
}) {
  const id = useId();
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <label htmlFor={id} className="font-medium">{props.label}</label>
        <span className="font-mono">{props.display ? props.display(props.value) : props.value}</span>
      </div>
      <input
        id={id}
        type="range"
        className="accent-orange w-full"
        min={props.min}
        max={props.max}
        step={props.step ?? 1}
        value={props.value}
        onChange={(e) => props.onChange(Number(e.currentTarget.value))}
      />
    </div>
  );
}

/** Row of segmented choices (radio group styled as pills). */
export function Choice<T extends string | number>(props: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-1 text-sm font-medium">{props.label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {props.options.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            aria-pressed={o.value === props.value}
            onClick={() => props.onChange(o.value)}
            className="aria-pressed:bg-ink aria-pressed:text-paper hover:bg-hover min-h-9 rounded-full border-[1.5px] border-ink px-3 text-sm font-medium"
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Number input with a label and unit. */
export function NumberField(props: { label: string; value: number; min?: number; max?: number; unit?: string; onChange: (v: number) => void }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{props.label}</label>
      <div className="flex items-center gap-2">
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={props.min}
          max={props.max}
          value={props.value}
          onChange={(e) => {
            const v = Number(e.currentTarget.value);
            if (Number.isFinite(v) && v > 0) props.onChange(v);
          }}
          className="min-h-10 w-full rounded-[9px] border-[1.5px] border-line bg-paper px-3 text-base focus:border-ink"
        />
        {props.unit && <span className="text-graphite text-sm">{props.unit}</span>}
      </div>
    </div>
  );
}
