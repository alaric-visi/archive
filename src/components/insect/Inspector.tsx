import { insectStore, useInsect } from "../../lib/insect/insect-store";
import type { Part, Vec3 } from "../../lib/insect/insect-types";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function VisualSlider({
  value,
  min,
  max,
  step,
  fillClass,
  onChange,
}: {
  value: number;
  min: number;
  max: number;
  step: number;
  fillClass: string;
  onChange: (v: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const signed = min < 0 && max > 0;

  const clamp = (v: number) => Math.max(min, Math.min(max, v));
  const updateFromX = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    const raw = min + t * (max - min);
    const snapped = Math.round(raw / step) * step;
    onChange(clamp(parseFloat(snapped.toFixed(6))));
  };

  const pct = ((clamp(value) - min) / (max - min)) * 100;
  const zeroPct = signed ? ((0 - min) / (max - min)) * 100 : 0;
  const fillLeft = Math.min(pct, zeroPct);
  const fillWidth = Math.abs(pct - zeroPct);

  return (
    <div
      ref={ref}
      onPointerDown={(e) => {
        dragging.current = true;
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        updateFromX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging.current) updateFromX(e.clientX);
      }}
      onPointerUp={(e) => {
        dragging.current = false;
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
      className="relative h-6 w-full cursor-pointer touch-none select-none"
    >
      <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-white/10 ring-1 ring-inset ring-white/5" />
      {signed && (
        <div
          className="absolute top-1/2 h-3.5 w-px -translate-x-1/2 -translate-y-1/2 bg-white/40"
          style={{ left: `${zeroPct}%` }}
        />
      )}
      <div
        className={`absolute top-1/2 h-2 -translate-y-1/2 rounded-full ${fillClass}`}
        style={{ left: `${fillLeft}%`, width: `${fillWidth}%` }}
      />
      <div
        className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[oklch(0.2_0.02_250)] shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
        style={{ left: `${pct}%` }}
      />
    </div>
  );
}

function NumberField({
  value,
  min,
  max,
  step,
  onChange,
}: {
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  const [text, setText] = useState(value.toFixed(2));
  const focused = useRef(false);
  useEffect(() => {
    if (!focused.current) setText(value.toFixed(2));
  }, [value]);
  const commit = () => {
    const n = parseFloat(text);
    if (Number.isFinite(n)) {
      const snapped = Math.round(n / step) * step;
      onChange(Math.max(min, Math.min(max, parseFloat(snapped.toFixed(6)))));
    } else {
      setText(value.toFixed(2));
    }
  };
  return (
    <input
      value={text}
      onChange={(e) => setText(e.target.value)}
      onFocus={() => {
        focused.current = true;
      }}
      onBlur={() => {
        focused.current = false;
        commit();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter") (e.target as HTMLInputElement).blur();
      }}
      className="w-14 rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-right font-mono text-[11px] text-white/80 outline-none focus:border-white/30"
    />
  );
}

function Vec3Sliders({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: Vec3;
  min: number;
  max: number;
  step: number;
  onChange: (v: Vec3) => void;
}) {
  const axes: Array<{ key: 0 | 1 | 2; name: string; color: string; fill: string }> = [
    { key: 0, name: "X", color: "text-rose-300", fill: "bg-rose-400" },
    { key: 1, name: "Y", color: "text-emerald-300", fill: "bg-emerald-400" },
    { key: 2, name: "Z", color: "text-sky-300", fill: "bg-sky-400" },
  ];
  return (
    <div className="space-y-2.5">
      <Label className="text-xs uppercase tracking-wider text-white/50">{label}</Label>
      {axes.map((a) => (
        <div key={a.name} className="flex items-center gap-2">
          <span className={`w-4 text-xs font-mono ${a.color}`}>{a.name}</span>
          <div className="flex-1">
            <VisualSlider
              value={value[a.key]}
              min={min}
              max={max}
              step={step}
              fillClass={a.fill}
              onChange={(v) => {
                const next = [...value] as Vec3;
                next[a.key] = v;
                onChange(next);
              }}
            />
          </div>
          <NumberField
            value={value[a.key]}
            min={min}
            max={max}
            step={step}
            onChange={(v) => {
              const next = [...value] as Vec3;
              next[a.key] = v;
              onChange(next);
            }}
          />
        </div>
      ))}
    </div>
  );
}

function ShapeSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs uppercase tracking-wider text-white/50">{label}</Label>
      <div className="flex items-center gap-2">
        <div className="flex-1">
          <VisualSlider
            value={value}
            min={min}
            max={max}
            step={step}
            fillClass="bg-cyan-400"
            onChange={onChange}
          />
        </div>
        <NumberField value={value} min={min} max={max} step={step} onChange={onChange} />
      </div>
    </div>
  );
}

function ParentPicker({ part, parts }: { part: Part; parts: Record<string, Part> }) {
  // disallow self/descendants
  const descendants = new Set<string>();
  const collect = (id: string) => {
    descendants.add(id);
    Object.values(parts)
      .filter((p) => p.parentId === id)
      .forEach((c) => collect(c.id));
  };
  collect(part.id);
  const candidates = Object.values(parts).filter((p) => !descendants.has(p.id));
  return (
    <div className="space-y-2">
      <Label className="text-xs uppercase tracking-wider text-white/50">Connected to</Label>
      <select
        value={part.parentId ?? ""}
        onChange={(e) => insectStore.setParent(part.id, e.target.value || null)}
        className="w-full rounded-md border border-white/10 bg-white/5 px-2 py-1.5 text-sm text-white outline-none focus:border-white/30"
      >
        <option value="">— Root (workspace) —</option>
        {candidates.map((c) => (
          <option key={c.id} value={c.id}>
            {c.type} · {c.id.slice(0, 4)}
          </option>
        ))}
      </select>
    </div>
  );
}

export function Inspector() {
  const { parts, selectedId } = useInsect();
  const part = selectedId ? parts[selectedId] : null;

  return (
    <aside className="flex h-full w-72 2xl:w-80 flex-col border-l border-white/10 bg-[oklch(0.18_0.02_250)] text-foreground">
      <div className="border-b border-white/10 p-4">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-white/70">
          Inspector
        </h2>
        {part ? (
          <div className="mt-1 flex items-center gap-2">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: part.color }}
            />
            <span className="text-xs capitalize text-white/80">{part.type}</span>
            <span className="ml-auto font-mono text-[10px] text-white/40">
              #{part.id.slice(0, 6)}
            </span>
          </div>
        ) : (
          <p className="mt-1 text-xs text-white/50">Select a part to edit it.</p>
        )}
      </div>

      {part && (
        <div className="flex-1 space-y-6 overflow-y-auto scrollbar-custom p-4">
          <ParentPicker part={part} parts={parts} />

          <Vec3Sliders
            label="Position offset"
            value={part.position}
            min={-4}
            max={4}
            step={0.05}
            onChange={(v) => insectStore.updatePart(part.id, { position: v })}
          />
          <Vec3Sliders
            label="Rotation (rad)"
            value={part.rotation}
            min={-Math.PI}
            max={Math.PI}
            step={0.05}
            onChange={(v) => insectStore.updatePart(part.id, { rotation: v })}
          />
          <Vec3Sliders
            label="Scale"
            value={part.scale}
            min={0.1}
            max={3}
            step={0.05}
            onChange={(v) => insectStore.updatePart(part.id, { scale: v })}
          />

          <div className="space-y-3 border-t border-white/10 pt-4">
            <Label className="text-xs uppercase tracking-wider text-white/50">Shape</Label>
            <ShapeSlider
              label="Length"
              value={part.shape.length}
              min={0.1}
              max={5}
              step={0.05}
              onChange={(v) => insectStore.updateShape(part.id, { length: v })}
            />
            <ShapeSlider
              label="Radius (base)"
              value={part.shape.radiusBottom}
              min={0.02}
              max={2}
              step={0.02}
              onChange={(v) => insectStore.updateShape(part.id, { radiusBottom: v })}
            />
            <ShapeSlider
              label="Radius (tip)"
              value={part.shape.radiusTop}
              min={0.02}
              max={2}
              step={0.02}
              onChange={(v) => insectStore.updateShape(part.id, { radiusTop: v })}
            />
            <ShapeSlider
              label="Segments"
              value={part.shape.segments}
              min={3}
              max={32}
              step={1}
              onChange={(v) => insectStore.updateShape(part.id, { segments: Math.round(v) })}
            />
          </div>

          <div className="space-y-2 border-t border-white/10 pt-4">
            <Label className="text-xs uppercase tracking-wider text-white/50">Color</Label>
            <input
              type="color"
              value={part.color}
              onChange={(e) => insectStore.updatePart(part.id, { color: e.target.value })}
              className="h-9 w-full cursor-pointer rounded-md border border-white/10 bg-transparent"
            />
          </div>

          <Button
            variant="destructive"
            className="w-full"
            onClick={() => insectStore.removePart(part.id)}
          >
            <Trash2 className="mr-2 h-4 w-4" /> Remove part & children
          </Button>
        </div>
      )}
    </aside>
  );
}