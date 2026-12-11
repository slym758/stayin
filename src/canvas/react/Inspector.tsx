"use client";

import { useId, type ReactNode } from "react";
import {
  AlignCenterHorizontal,
  AlignCenterVertical,
  AlignEndHorizontal,
  AlignEndVertical,
  AlignHorizontalDistributeCenter,
  AlignStartHorizontal,
  AlignStartVertical,
  AlignVerticalDistributeCenter,
  ArrowDownToLine,
  ArrowUpToLine,
  ChevronDown,
  ChevronUp,
  Copy,
  FlipHorizontal2,
  FlipVertical2,
  Lock,
  Trash2,
  Unlock,
  type LucideIcon,
} from "lucide-react";
import { useI18n } from "@/i18n/client";
import { format } from "@/i18n";
import type { Editor } from "../editor";
import { selectionBounds } from "../geometry";
import { toDeg, toRad } from "../math";
import {
  NEUTRAL_FILTERS,
  type BlendMode,
  type CanvasNode,
  type FontFamily,
  type ImageNode,
  type PathNode,
  type ShapeNode,
  type TextNode,
} from "../types";
import { useEditorState } from "./hooks";

/* ───────────── compact fields ───────────── */

function Section({
  title,
  children,
  action,
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="border-line space-y-3 border-b px-4 py-4 last:border-b-0">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-graphite text-xs font-semibold">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}

function Num({
  label,
  value,
  onChange,
  step = 1,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  step?: number;
  suffix?: string;
}) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className="bg-paper border-line focus-within:border-ink flex min-h-9 items-center gap-1.5 rounded-[12px] border px-2.5 text-sm"
    >
      <span className="text-graphite shrink-0 text-xs font-semibold">
        {label}
      </span>
      <input
        id={id}
        type="number"
        step={step}
        value={Number.isFinite(value) ? Math.round(value * 100) / 100 : 0}
        onChange={(e) => {
          const v = Number(e.currentTarget.value);
          if (Number.isFinite(v)) onChange(v);
        }}
        className="w-full min-w-0 bg-transparent text-right tabular-nums outline-none"
      />
      {suffix && <span className="text-graphite text-xs">{suffix}</span>}
    </label>
  );
}

function Range({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  unit = "",
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  unit?: string;
}) {
  const id = useId();
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        <span className="text-graphite tabular-nums">
          {Math.round(value * 10) / 10}
          {unit}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.currentTarget.value))}
        className="w-full accent-[var(--cat-v)]"
      />
    </div>
  );
}

function Swatch({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className="bg-paper border-line flex min-h-9 items-center gap-2 rounded-[12px] border px-1.5 text-sm"
    >
      <input
        id={id}
        type="color"
        value={toHex(value)}
        onChange={(e) => onChange(e.currentTarget.value)}
        className="size-7 shrink-0 cursor-pointer rounded-[8px] border-0 bg-transparent p-0"
      />
      <span className="min-w-0 flex-1 truncate">{label}</span>
      <span className="text-graphite pr-1.5 font-mono text-xs uppercase">
        {toHex(value)}
      </span>
    </label>
  );
}

function Check({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex min-h-8 cursor-pointer items-center gap-2 text-sm font-medium">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.currentTarget.checked)}
        className="size-4 accent-[var(--cat-v)]"
      />
      {label}
    </label>
  );
}

function Select<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: [T, string][];
  onChange: (v: T) => void;
}) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className="bg-paper border-line flex min-h-9 items-center gap-2 rounded-[12px] border px-2.5 text-sm"
    >
      <span className="text-graphite shrink-0 text-xs font-semibold">
        {label}
      </span>
      <select
        id={id}
        value={String(value)}
        onChange={(e) => {
          const raw = e.currentTarget.value;
          const hit = options.find(([v]) => String(v) === raw);
          if (hit) onChange(hit[0]);
        }}
        className="min-w-0 flex-1 bg-transparent text-right outline-none"
      >
        {options.map(([v, l]) => (
          <option key={String(v)} value={String(v)}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}

function Segment<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: [T, string][];
  onChange: (v: T) => void;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="bg-paper border-line flex rounded-full border p-0.5"
    >
      {options.map(([v, l]) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={value === v}
          onClick={() => onChange(v)}
          className="aria-checked:bg-ink min-h-8 flex-1 rounded-full px-2 text-xs font-semibold aria-checked:text-[var(--paper-solid)]"
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function IconBtn({
  icon: Icon,
  label,
  onClick,
  disabled,
}: {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="hover:bg-hover grid size-9 place-items-center rounded-[12px] disabled:opacity-35"
    >
      <Icon size={16} aria-hidden="true" />
    </button>
  );
}

function toHex(c: string) {
  return /^#[0-9a-f]{6}$/i.test(c)
    ? c
    : /^#[0-9a-f]{3}$/i.test(c)
      ? `#${[...c.slice(1)].map((x) => x + x).join("")}`
      : "#000000";
}

const PRESETS: [string, number, number][] = [
  ["1:1 · 1080", 1080, 1080],
  ["4:5 · 1080×1350", 1080, 1350],
  ["9:16 · 1080×1920", 1080, 1920],
  ["16:9 · 1920×1080", 1920, 1080],
  ["OG · 1200×630", 1200, 630],
  ["A4 · 2480×3508", 2480, 3508],
];

/* ───────────── inspector ───────────── */

/** Properties of the selection, or of the canvas itself when nothing is selected. */
export function Inspector({ editor }: { editor: Editor }) {
  const { t } = useI18n();
  const c = t.canvas;
  const s = useEditorState(editor);
  const nodes = s.doc.nodes.filter((n) => s.selection.includes(n.id));
  const set =
    (key: string) =>
    (patch: Partial<CanvasNode> | ((n: CanvasNode) => Partial<CanvasNode>)) =>
      editor.updateSelected(patch, `prop:${key}`);

  if (!nodes.length) {
    const doc = s.doc;
    return (
      <div>
        <Section title={c.artboard}>
          <div className="grid grid-cols-2 gap-2">
            <Num
              label="W"
              value={doc.width}
              onChange={(v) => editor.setArtboard({ width: v }, "artboard:w")}
            />
            <Num
              label="H"
              value={doc.height}
              onChange={(v) => editor.setArtboard({ height: v }, "artboard:h")}
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map(([label, w, h]) => (
              <button
                key={label}
                type="button"
                onClick={() => editor.setArtboard({ width: w, height: h })}
                className="hover:bg-hover border-line min-h-8 rounded-full border px-2.5 text-xs font-medium"
              >
                {label}
              </button>
            ))}
          </div>
          <Check
            label={c.transparent}
            checked={!doc.background}
            onChange={(v) =>
              editor.setArtboard({ background: v ? null : "#ffffff" })
            }
          />
          {doc.background && (
            <Swatch
              label={c.background}
              value={doc.background}
              onChange={(v) =>
                editor.setArtboard({ background: v }, "artboard:bg")
              }
            />
          )}
          {doc.nodes.length > 0 && (
            <button
              type="button"
              onClick={editor.trimToContent}
              className="hover:bg-hover border-ink min-h-9 w-full rounded-full border text-sm font-semibold"
            >
              {c.trim}
            </button>
          )}
        </Section>
        {(s.tool === "draw" || s.tool === "line" || s.tool === "arrow") && (
          <Section title={c.pen}>
            <Swatch
              label={c.color}
              value={s.pen.color}
              onChange={(v) => editor.setPen({ color: v })}
            />
            <Range
              label={c.strokeWidth}
              value={s.pen.width}
              min={1}
              max={80}
              onChange={(v) => editor.setPen({ width: v })}
              unit="px"
            />
          </Section>
        )}
        {(s.tool === "rect" || s.tool === "ellipse") && (
          <Section title={c.fill}>
            <Swatch
              label={c.fill}
              value={s.shapeFill}
              onChange={editor.setShapeFill}
            />
          </Section>
        )}
        <Section title={c.shortcuts}>
          <Check
            label={c.snapping}
            checked={s.snapping}
            onChange={editor.setSnapping}
          />
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-xs">
            {c.shortcutList.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="font-mono font-semibold whitespace-nowrap">
                  {k}
                </dt>
                <dd className="text-graphite">{v}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </div>
    );
  }

  const one = nodes.length === 1 ? nodes[0] : null;
  const frame = one ?? selectionBounds(nodes)!;
  const locked = nodes.every((n) => n.locked);
  const same = nodes.every((n) => n.type === nodes[0].type)
    ? nodes[0].type
    : null;
  const first = nodes[0];

  return (
    <div>
      <Section
        title={
          one
            ? `${c.types[one.type]} · ${one.name}`
            : format(c.selected, { n: nodes.length })
        }
      >
        <div className="flex flex-wrap items-center gap-0.5">
          <IconBtn
            icon={AlignStartVertical}
            label={c.alignLeft}
            onClick={() => editor.align("left")}
          />
          <IconBtn
            icon={AlignCenterVertical}
            label={c.alignHCenter}
            onClick={() => editor.align("hcenter")}
          />
          <IconBtn
            icon={AlignEndVertical}
            label={c.alignRight}
            onClick={() => editor.align("right")}
          />
          <IconBtn
            icon={AlignStartHorizontal}
            label={c.alignTop}
            onClick={() => editor.align("top")}
          />
          <IconBtn
            icon={AlignCenterHorizontal}
            label={c.alignVCenter}
            onClick={() => editor.align("vcenter")}
          />
          <IconBtn
            icon={AlignEndHorizontal}
            label={c.alignBottom}
            onClick={() => editor.align("bottom")}
          />
          {nodes.length >= 3 && (
            <>
              <IconBtn
                icon={AlignHorizontalDistributeCenter}
                label={c.distributeH}
                onClick={() => editor.distribute("x")}
              />
              <IconBtn
                icon={AlignVerticalDistributeCenter}
                label={c.distributeV}
                onClick={() => editor.distribute("y")}
              />
            </>
          )}
        </div>
        {one && (
          <div className="grid grid-cols-2 gap-2">
            <Num
              label="X"
              value={one.x}
              onChange={(v) => editor.updateSelected({ x: v }, "prop:x")}
            />
            <Num
              label="Y"
              value={one.y}
              onChange={(v) => editor.updateSelected({ y: v }, "prop:y")}
            />
            <Num
              label="W"
              value={one.w}
              onChange={(v) =>
                v > 0 &&
                editor.updateSelected((n) => scaleTo(n, v, n.h), "prop:w")
              }
            />
            <Num
              label="H"
              value={one.h}
              onChange={(v) =>
                v > 0 &&
                editor.updateSelected((n) => scaleTo(n, n.w, v), "prop:h")
              }
            />
            <Num
              label="∠"
              value={Math.round(toDeg(one.rotation) * 10) / 10}
              suffix="°"
              onChange={(v) =>
                editor.updateSelected({ rotation: toRad(v) }, "prop:rot")
              }
            />
          </div>
        )}
        {!one && (
          <p className="text-graphite text-xs tabular-nums">
            {Math.round(frame.w)} × {Math.round(frame.h)}
          </p>
        )}
        <Range
          label={c.opacity}
          value={Math.round(first.opacity * 100)}
          min={0}
          max={100}
          unit="%"
          onChange={(v) => set("opacity")({ opacity: v / 100 })}
        />
        <Select<BlendMode>
          label={c.blend}
          value={first.blend}
          options={Object.entries(c.blends) as [BlendMode, string][]}
          onChange={(v) => editor.updateSelected({ blend: v })}
        />
        <div className="flex flex-wrap items-center gap-0.5">
          <IconBtn
            icon={FlipHorizontal2}
            label={c.flipH}
            onClick={() => editor.flip("x")}
          />
          <IconBtn
            icon={FlipVertical2}
            label={c.flipV}
            onClick={() => editor.flip("y")}
          />
          <IconBtn
            icon={ArrowUpToLine}
            label={c.front}
            onClick={() => editor.order("front")}
          />
          <IconBtn
            icon={ChevronUp}
            label={c.forward}
            onClick={() => editor.order("forward")}
          />
          <IconBtn
            icon={ChevronDown}
            label={c.backward}
            onClick={() => editor.order("backward")}
          />
          <IconBtn
            icon={ArrowDownToLine}
            label={c.back}
            onClick={() => editor.order("back")}
          />
          <IconBtn
            icon={locked ? Lock : Unlock}
            label={locked ? c.unlock : c.lock}
            onClick={() => editor.updateSelected({ locked: !locked })}
          />
          <IconBtn icon={Copy} label={c.duplicate} onClick={editor.duplicate} />
          <IconBtn
            icon={Trash2}
            label={c.delete}
            onClick={editor.deleteSelection}
          />
        </div>
      </Section>

      {same === "image" && (
        <ImageProps editor={editor} node={first as ImageNode} />
      )}
      {same === "text" && (
        <TextProps editor={editor} node={first as TextNode} />
      )}
      {(same === "rect" || same === "ellipse") && (
        <ShapeProps editor={editor} node={first as ShapeNode} />
      )}
      {(same === "line" || same === "arrow" || same === "draw") && (
        <PathProps editor={editor} node={first as PathNode} />
      )}

      <Section
        title={c.shadow}
        action={
          <Check
            label=""
            checked={!!first.shadow}
            onChange={(v) =>
              editor.updateSelected({
                shadow: v
                  ? { color: "#00000080", blur: 24, x: 0, y: 10 }
                  : null,
              })
            }
          />
        }
      >
        {first.shadow && (
          <>
            <Swatch
              label={c.color}
              value={first.shadow.color.slice(0, 7)}
              onChange={(v) =>
                set("shadow")((n) => ({
                  shadow: { ...n.shadow!, color: `${v}99` },
                }))
              }
            />
            <Range
              label={c.blur}
              value={first.shadow.blur}
              min={0}
              max={120}
              onChange={(v) =>
                set("shadowBlur")((n) => ({
                  shadow: { ...n.shadow!, blur: v },
                }))
              }
              unit="px"
            />
            <div className="grid grid-cols-2 gap-2">
              <Num
                label={c.offsetX}
                value={first.shadow.x}
                onChange={(v) =>
                  set("shadowX")((n) => ({ shadow: { ...n.shadow!, x: v } }))
                }
              />
              <Num
                label={c.offsetY}
                value={first.shadow.y}
                onChange={(v) =>
                  set("shadowY")((n) => ({ shadow: { ...n.shadow!, y: v } }))
                }
              />
            </div>
          </>
        )}
      </Section>
    </div>
  );
}

/** Resizes around the centre from the inspector, scaling path points like a drag would. */
function scaleTo(n: CanvasNode, w: number, h: number): Partial<CanvasNode> {
  const cx = n.x + n.w / 2;
  const cy = n.y + n.h / 2;
  const box = { x: cx - w / 2, y: cy - h / 2, w, h };
  if (n.type === "line" || n.type === "arrow" || n.type === "draw") {
    const sx = w / n.w;
    const sy = h / n.h;
    return {
      ...box,
      points: n.points.map((v, i) => (i % 2 ? v * sy : v * sx)),
    } as Partial<CanvasNode>;
  }
  return box;
}

function ImageProps({ editor, node }: { editor: Editor; node: ImageNode }) {
  const c = useI18n().t.canvas;
  const f = node.filters;
  const setF = (k: keyof typeof f) => (v: number) =>
    editor.updateSelected(
      (n) =>
        ({
          filters: { ...(n as ImageNode).filters, [k]: v },
        }) as Partial<CanvasNode>,
      `filter:${k}`,
    );
  const changed = (Object.keys(NEUTRAL_FILTERS) as (keyof typeof f)[]).some(
    (k) => f[k] !== NEUTRAL_FILTERS[k],
  );
  return (
    <>
      <Section
        title={c.filters}
        action={
          changed && (
            <button
              type="button"
              onClick={() =>
                editor.updateSelected({
                  filters: { ...NEUTRAL_FILTERS },
                } as Partial<CanvasNode>)
              }
              className="text-graphite hover:text-ink text-xs font-semibold underline underline-offset-2"
            >
              {c.resetFilters}
            </button>
          )
        }
      >
        <Range
          label={c.brightness}
          value={f.brightness}
          min={0}
          max={200}
          unit="%"
          onChange={setF("brightness")}
        />
        <Range
          label={c.contrast}
          value={f.contrast}
          min={0}
          max={200}
          unit="%"
          onChange={setF("contrast")}
        />
        <Range
          label={c.saturate}
          value={f.saturate}
          min={0}
          max={300}
          unit="%"
          onChange={setF("saturate")}
        />
        <Range
          label={c.hue}
          value={f.hue}
          min={-180}
          max={180}
          unit="°"
          onChange={setF("hue")}
        />
        <Range
          label={c.grayscale}
          value={f.grayscale}
          min={0}
          max={100}
          unit="%"
          onChange={setF("grayscale")}
        />
        <Range
          label={c.sepia}
          value={f.sepia}
          min={0}
          max={100}
          unit="%"
          onChange={setF("sepia")}
        />
        <Range
          label={c.invert}
          value={f.invert}
          min={0}
          max={100}
          unit="%"
          onChange={setF("invert")}
        />
        <Range
          label={c.blur}
          value={f.blur}
          min={0}
          max={40}
          step={0.5}
          unit="px"
          onChange={setF("blur")}
        />
      </Section>
      <Section title={c.border}>
        <Range
          label={c.radius}
          value={node.radius}
          min={0}
          max={Math.round(Math.min(node.w, node.h) / 2)}
          unit="px"
          onChange={(v) =>
            editor.updateSelected(
              { radius: v } as Partial<CanvasNode>,
              "prop:radius",
            )
          }
        />
        <Check
          label={c.border}
          checked={!!node.stroke}
          onChange={(v) =>
            editor.updateSelected({
              stroke: v ? { color: "#ffffff", width: 12 } : null,
            } as Partial<CanvasNode>)
          }
        />
        {node.stroke && (
          <>
            <Swatch
              label={c.color}
              value={node.stroke.color}
              onChange={(v) =>
                editor.updateSelected(
                  (n) =>
                    ({
                      stroke: { ...(n as ImageNode).stroke!, color: v },
                    }) as Partial<CanvasNode>,
                  "prop:stroke",
                )
              }
            />
            <Range
              label={c.strokeWidth}
              value={node.stroke.width}
              min={1}
              max={80}
              unit="px"
              onChange={(v) =>
                editor.updateSelected(
                  (n) =>
                    ({
                      stroke: { ...(n as ImageNode).stroke!, width: v },
                    }) as Partial<CanvasNode>,
                  "prop:strokeW",
                )
              }
            />
          </>
        )}
      </Section>
    </>
  );
}

function TextProps({ editor, node }: { editor: Editor; node: TextNode }) {
  const c = useI18n().t.canvas;
  const up = (patch: Partial<TextNode>, key?: string) =>
    editor.updateSelected(patch as Partial<CanvasNode>, key ?? null);
  return (
    <Section title={c.text}>
      <textarea
        value={node.text}
        aria-label={c.text}
        rows={3}
        onChange={(e) => editor.setText(node.id, e.currentTarget.value)}
        className="bg-paper border-line focus:border-ink w-full rounded-[12px] border p-2.5 text-sm outline-none"
      />
      <Select<FontFamily>
        label={c.font}
        value={node.font}
        options={Object.entries(c.fonts) as [FontFamily, string][]}
        onChange={(v) => up({ font: v })}
      />
      <div className="grid grid-cols-2 gap-2">
        <Num
          label={c.size}
          value={node.size}
          onChange={(v) => v > 0 && up({ size: v }, "prop:size")}
          suffix="px"
        />
        <Select<400 | 600 | 800>
          label={c.weight}
          value={node.weight}
          options={[
            [400, c.weights[400]],
            [600, c.weights[600]],
            [800, c.weights[800]],
          ]}
          onChange={(v) => up({ weight: v })}
        />
      </div>
      <Segment
        label={c.textAlign}
        value={node.align}
        options={[
          ["left", c.left],
          ["center", c.center],
          ["right", c.right],
        ]}
        onChange={(v) => up({ align: v })}
      />
      <Check
        label={c.italic}
        checked={node.italic}
        onChange={(v) => up({ italic: v })}
      />
      <Swatch
        label={c.color}
        value={node.fill}
        onChange={(v) => up({ fill: v }, "prop:fill")}
      />
      <Range
        label={c.lineHeight}
        value={node.lineHeight}
        min={0.7}
        max={3}
        step={0.05}
        onChange={(v) => up({ lineHeight: v }, "prop:lh")}
      />
      <Range
        label={c.letterSpacing}
        value={node.letterSpacing}
        min={-10}
        max={60}
        step={0.5}
        unit="px"
        onChange={(v) => up({ letterSpacing: v }, "prop:ls")}
      />
      <Check
        label={c.outline}
        checked={!!node.stroke}
        onChange={(v) =>
          up({
            stroke: v
              ? {
                  color: "#000000",
                  width: Math.max(1, Math.round(node.size / 18)),
                }
              : null,
          })
        }
      />
      {node.stroke && (
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <Swatch
            label={c.color}
            value={node.stroke.color}
            onChange={(v) =>
              up({ stroke: { ...node.stroke!, color: v } }, "prop:tstroke")
            }
          />
          <div className="w-24">
            <Num
              label="px"
              value={node.stroke.width}
              onChange={(v) =>
                v >= 0 &&
                up({ stroke: { ...node.stroke!, width: v } }, "prop:tstrokeW")
              }
            />
          </div>
        </div>
      )}
      <Check
        label={c.box}
        checked={!!node.background}
        onChange={(v) =>
          up({
            background: v
              ? {
                  color: "#ffffff",
                  padding: Math.round(node.size / 3),
                  radius: Math.round(node.size / 4),
                }
              : null,
          })
        }
      />
      {node.background && (
        <>
          <Swatch
            label={c.color}
            value={node.background.color}
            onChange={(v) =>
              up({ background: { ...node.background!, color: v } }, "prop:tbg")
            }
          />
          <div className="grid grid-cols-2 gap-2">
            <Num
              label={c.padding}
              value={node.background.padding}
              onChange={(v) =>
                up(
                  {
                    background: {
                      ...node.background!,
                      padding: Math.max(0, v),
                    },
                  },
                  "prop:tpad",
                )
              }
            />
            <Num
              label={c.radius}
              value={node.background.radius}
              onChange={(v) =>
                up(
                  {
                    background: { ...node.background!, radius: Math.max(0, v) },
                  },
                  "prop:trad",
                )
              }
            />
          </div>
        </>
      )}
    </Section>
  );
}

function ShapeProps({ editor, node }: { editor: Editor; node: ShapeNode }) {
  const c = useI18n().t.canvas;
  const up = (patch: Partial<ShapeNode>, key?: string) =>
    editor.updateSelected(patch as Partial<CanvasNode>, key ?? null);
  return (
    <Section title={c.fill}>
      <Check
        label={c.fill}
        checked={!!node.fill}
        onChange={(v) => up({ fill: v ? "#6c5ce7" : null })}
      />
      {node.fill && (
        <Swatch
          label={c.fill}
          value={node.fill}
          onChange={(v) => up({ fill: v }, "prop:fill")}
        />
      )}
      <Check
        label={c.stroke}
        checked={!!node.stroke}
        onChange={(v) =>
          up({ stroke: v ? { color: "#15161c", width: 6 } : null })
        }
      />
      {node.stroke && (
        <>
          <Swatch
            label={c.color}
            value={node.stroke.color}
            onChange={(v) =>
              up({ stroke: { ...node.stroke!, color: v } }, "prop:stroke")
            }
          />
          <Range
            label={c.strokeWidth}
            value={node.stroke.width}
            min={1}
            max={80}
            unit="px"
            onChange={(v) =>
              up({ stroke: { ...node.stroke!, width: v } }, "prop:strokeW")
            }
          />
          <Check
            label={c.dashed}
            checked={!!node.stroke.dash}
            onChange={(v) => up({ stroke: { ...node.stroke!, dash: v } })}
          />
        </>
      )}
      {node.type === "rect" && (
        <Range
          label={c.radius}
          value={node.radius}
          min={0}
          max={Math.round(Math.min(node.w, node.h) / 2)}
          unit="px"
          onChange={(v) => up({ radius: v }, "prop:radius")}
        />
      )}
    </Section>
  );
}

function PathProps({ editor, node }: { editor: Editor; node: PathNode }) {
  const c = useI18n().t.canvas;
  const up = (patch: Partial<PathNode["stroke"]>, key?: string) =>
    editor.updateSelected(
      (n) =>
        ({
          stroke: { ...(n as PathNode).stroke, ...patch },
        }) as Partial<CanvasNode>,
      key ?? null,
    );
  return (
    <Section title={c.stroke}>
      <Swatch
        label={c.color}
        value={node.stroke.color}
        onChange={(v) => up({ color: v }, "prop:stroke")}
      />
      <Range
        label={c.strokeWidth}
        value={node.stroke.width}
        min={1}
        max={80}
        unit="px"
        onChange={(v) => up({ width: v }, "prop:strokeW")}
      />
      {node.type !== "draw" && (
        <Check
          label={c.dashed}
          checked={!!node.stroke.dash}
          onChange={(v) => up({ dash: v })}
        />
      )}
    </Section>
  );
}
