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
        <label htmlFor={id} className="font-medium">
          {props.label}
        </label>
        <span className="font-semibold tabular-nums">
          {props.display ? props.display(props.value) : props.value}
        </span>
      </div>
      <input
        id={id}
        type="range"
        className="accent-[var(--ink)] w-full"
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
            className="aria-pressed:bg-ink aria-pressed:text-[var(--paper-solid)] hover:bg-hover min-h-9 rounded-full border border-ink px-3 text-sm font-medium"
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Number input with a label and unit. */
export function NumberField(props: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {props.label}
      </label>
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
          className="min-h-10 w-full rounded-[12px] border border-line bg-paper px-3 text-base focus:border-ink"
        />
        {props.unit && (
          <span className="text-graphite text-sm">{props.unit}</span>
        )}
      </div>
    </div>
  );
}

/** Single-line text input with a label and optional hint. */
export function TextField(props: {
  label: string;
  value: string;
  placeholder?: string;
  hint?: string;
  mono?: boolean;
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className="min-w-48">
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {props.label}
      </label>
      <input
        id={id}
        type="text"
        spellCheck={false}
        value={props.value}
        placeholder={props.placeholder}
        onChange={(e) => props.onChange(e.currentTarget.value)}
        className={`bg-paper h-10 w-full rounded-[14px] border border-ink px-3 text-sm ${props.mono ? "font-mono" : ""}`}
      />
      {props.hint && <p className="text-graphite mt-1 text-xs">{props.hint}</p>}
    </div>
  );
}

/** Labeled checkbox. */
export function Toggle(props: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex min-h-9 cursor-pointer items-center gap-2 text-sm font-medium">
      <input
        type="checkbox"
        className="accent-[var(--ink)] size-4"
        checked={props.checked}
        onChange={(e) => props.onChange(e.currentTarget.checked)}
      />
      {props.label}
    </label>
  );
}

/** Colour swatch with its hex value. */
export function ColorField(props: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {props.label}
      </label>
      <div className="flex items-center gap-2">
        <input
          id={id}
          type="color"
          value={props.value}
          onChange={(e) => props.onChange(e.currentTarget.value)}
          className="h-10 w-14 cursor-pointer rounded-[12px] border border-ink bg-paper p-1"
        />
        <input
          type="text"
          aria-label={props.label}
          spellCheck={false}
          value={props.value}
          onChange={(e) =>
            /^#[0-9a-f]{6}$/i.test(e.currentTarget.value) &&
            props.onChange(e.currentTarget.value)
          }
          className="bg-paper h-10 w-full rounded-[14px] border border-ink px-3 font-mono text-sm uppercase"
        />
      </div>
    </div>
  );
}
