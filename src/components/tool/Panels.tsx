"use client";

import type { ReactNode } from "react";
import { CopyButton } from "@/components/ui/CopyButton";

/** Two-column page: controls on the side, results in the main column. */
export function SplitLayout({
  aside,
  children,
}: {
  aside: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
      <aside className="space-y-4 self-start rounded-[18px] border border-ink bg-chalk p-4">
        {aside}
      </aside>
      <div className="min-w-0 space-y-4">{children}</div>
    </div>
  );
}

export function Box({
  title,
  children,
  className = "",
}: {
  title?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-[18px] border border-ink bg-chalk p-4 ${className}`}
    >
      {title && (
        <h2 className="font-display mb-3 text-lg font-bold">{title}</h2>
      )}
      {children}
    </section>
  );
}

/** Label/value rows, each value copyable. */
export function ResultRows({
  rows,
  mono = true,
}: {
  rows: [ReactNode, string | undefined | null][];
  mono?: boolean;
}) {
  return (
    <dl className="divide-y divide-ink/15">
      {rows
        .filter(([, v]) => v !== undefined && v !== null && v !== "")
        .map(([k, v], i) => (
          <div key={i} className="flex items-center gap-3 py-1.5">
            <dt className="text-graphite w-40 shrink-0 text-sm">{k}</dt>
            <dd
              className={`min-w-0 flex-1 text-sm break-all ${mono ? "font-mono" : ""}`}
            >
              {v}
            </dd>
            <CopyButton compact text={v ?? ""} />
          </div>
        ))}
    </dl>
  );
}

/** Big highlighted numbers. */
export function Stats({ items }: { items: [ReactNode, ReactNode][] }) {
  return (
    <dl
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
      aria-live="polite"
    >
      {items.map(([k, v], i) => (
        <div key={i} className="rounded-[18px] border border-ink bg-chalk p-3">
          <dt className="text-graphite text-sm">{k}</dt>
          <dd className="font-display text-2xl font-bold break-all">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function TextInput({
  label,
  value,
  onChange,
  mono = true,
  placeholder,
  invalid,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  mono?: boolean;
  placeholder?: string;
  invalid?: boolean;
  type?: string;
}) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        spellCheck={false}
        aria-invalid={invalid || undefined}
        onChange={(e) => onChange(e.currentTarget.value)}
        className={`mt-1 w-full rounded-[14px] border bg-paper px-3 py-2 text-base ${mono ? "font-mono" : ""} ${invalid ? "border-danger" : "border-ink"}`}
      />
    </label>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  rows = 6,
  mono = true,
  readOnly,
}: {
  label: string;
  value: string;
  onChange?: (v: string) => void;
  rows?: number;
  mono?: boolean;
  readOnly?: boolean;
}) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <textarea
        rows={rows}
        value={value}
        readOnly={readOnly}
        spellCheck={false}
        onChange={(e) => onChange?.(e.currentTarget.value)}
        className={`mt-1 w-full resize-y rounded-[18px] border border-ink p-3 text-sm leading-relaxed ${readOnly ? "bg-chalk" : "bg-paper"} ${mono ? "font-mono" : ""}`}
      />
    </label>
  );
}

export function ErrorNote({ children }: { children: ReactNode }) {
  return (
    <p
      role="alert"
      className="text-danger rounded-[18px] border border-danger p-3 text-sm"
    >
      {children}
    </p>
  );
}

/** Output block with copy. */
export function Output({
  label,
  value,
  rows = 8,
}: {
  label: string;
  value: string;
  rows?: number;
}) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <span className="text-sm font-medium">{label}</span>
        <CopyButton compact text={value} />
      </div>
      <textarea
        readOnly
        rows={rows}
        value={value}
        aria-label={label}
        className="w-full resize-y rounded-[18px] border border-ink bg-chalk p-3 font-mono text-sm"
      />
    </div>
  );
}
