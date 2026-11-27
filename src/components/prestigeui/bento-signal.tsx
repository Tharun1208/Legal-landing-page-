"use client";

import React, { useState, useEffect, useMemo, useRef, useId } from "react";
import { motion, AnimatePresence, useReducedMotion, useInView, animate } from "framer-motion";
import { cn } from "@/utils/cn";
import { BentoSection, Tile, Caption, useLoop, EASE, RollingNumber } from "./bento-ui";

const ACCENT_COLOR = "#FF5B1F";
const TILE_CLASSES =
  "border border-black/[0.08] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.03)]";
const MUTED_TEXT = "text-black/55";
const SUBTLE_TEXT = "text-black/40";
const BODY_TEXT = "text-black/85";
const NUM_CLASSES = "tabular-nums";

function generatePoints(seed: number, slope: number, amp: number): number[] {
  return Array.from({ length: 32 }, (_, s) => 100 + slope * s + amp * Math.sin(0.62 * s + seed) + 0.45 * amp * Math.sin(1.7 * s + 2.3 * seed));
}

const MONTHS = ["Jul", "Aug", "Sep", "Oct"];

interface RangeData {
  values: number[];
  total: string;
  delta: string;
  at: (i: number) => string;
  axis: string[];
}

const RANGES: Record<string, RangeData> = {
  "7D": {
    values: generatePoints(0.4, 0.9, 5),
    total: "₹41,284",
    delta: "+4.1%",
    at: (e) => `Oct ${18 + Math.floor((7 * e) / 32)}, ${String((5 * e) % 24).padStart(2, "0")}:00`,
    axis: ["Oct 18", "Oct 20", "Oct 22", "Oct 24"],
  },
  "30D": {
    values: generatePoints(1.7, 1.6, 7),
    total: "₹184,620",
    delta: "+12.4%",
    at: (e) => `${e < 7 ? "Sep" : "Oct"} ${e < 7 ? 24 + e : e - 6}`,
    axis: ["Sep 24", "Oct 3", "Oct 13", "Oct 24"],
  },
  "90D": {
    values: generatePoints(3.1, 2.4, 9),
    total: "₹512,906",
    delta: "+31.8%",
    at: (e) => `${MONTHS[Math.floor((4 * e) / 32)]} ${1 + ((7 * e) % 28)}`,
    axis: ["Jul", "Aug", "Sep", "Oct"],
  },
};

const RANGE_KEYS = Object.keys(RANGES);

function RevenueChartTile() {
  const id = useId();
  const reduce = useReducedMotion();
  const [range, setRange] = useState("30D");
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const data = RANGES[range];

  const chart = useMemo(() => {
    const raw = data.values;
    const min = Math.min(...raw);
    const max = Math.max(...raw);
    const pts: [number, number][] = raw.map((v, i) => [(i / 31) * 600, 18 + (1 - (v - min) / (max - min)) * 164]);
    let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] ?? pts[i];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2] ?? p2;
      const cp1: [number, number] = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const cp2: [number, number] = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${cp1[0].toFixed(1)},${cp1[1].toFixed(1)} ${cp2[0].toFixed(1)},${cp2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    return { d, area: `${d} L600,200 L0,200 Z`, pts };
  }, [data]);

  const { ref } = useLoop(100000);
  const activeIdx = hoverIndex ?? 31;
  const currentPt = chart.pts[activeIdx];
  const px = (currentPt[0] / 600) * 100;
  const py = (currentPt[1] / 200) * 100;

  return (
    <div ref={ref} className="flex h-full flex-col justify-between">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className={cn("text-[13px] font-medium", MUTED_TEXT)}>Chamber Billings & Recovery</p>
          <div className="mt-1.5 flex items-baseline gap-3">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p
                key={range}
                className="text-[34px] leading-none font-medium tracking-[-0.035em] tabular-nums text-[#1c130c]"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                {data.total}
              </motion.p>
            </AnimatePresence>
            <span className={cn(NUM_CLASSES, "text-[12px] font-semibold text-emerald-700")}>
              {data.delta}
            </span>
          </div>
        </div>

        <div role="tablist" aria-label="Range" className="flex rounded-lg border border-black/[0.08] bg-black/[0.03] p-0.5">
          {RANGE_KEYS.map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={range === k}
              onClick={() => setRange(k)}
              className={cn(
                NUM_CLASSES,
                "relative h-7 cursor-pointer rounded-md px-2.5 text-[11px] font-medium transition-colors duration-200 outline-none",
                range === k ? "text-black font-semibold" : "text-black/50 hover:text-black/80"
              )}
            >
              {range === k && (
                <motion.span
                  layoutId={`${id}-range`}
                  className="absolute inset-0 rounded-md bg-white shadow-xs"
                  transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                />
              )}
              <span className="relative z-10">{k}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        className="relative mt-6 min-h-[200px] flex-1 cursor-crosshair touch-none"
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const idx = Math.max(0, Math.min(31, Math.round(((e.clientX - rect.left) / rect.width) * 31)));
          if (idx !== hoverIndex) setHoverIndex(idx);
        }}
        onPointerLeave={() => setHoverIndex(null)}
      >
        {[25, 50, 75].map((pct) => (
          <span key={pct} className="absolute inset-x-0 border-t border-dashed border-black/[0.07]" style={{ top: `${pct}%` }} />
        ))}

        <svg viewBox="0 0 600 200" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible text-[#1c130c]" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="currentColor" stopOpacity="0.08" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
            <clipPath id={`${id}-clip`}>
              <motion.rect
                x="0"
                y="-20"
                height="240"
                width={600}
                initial={!reduce && { width: 0 }}
                whileInView={{ width: 600 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: EASE }}
              />
            </clipPath>
          </defs>

          <g clipPath={`url(#${id}-clip)`}>
            <path d={chart.area} fill={`url(#${id}-fill)`} />
            <path d={chart.d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>

        {/* Hover Crosshair & Tooltip */}
        <div
          className="pointer-events-none absolute inset-y-0 transition-opacity duration-150"
          style={{ left: `${px}%`, opacity: hoverIndex !== null ? 1 : 0 }}
        >
          <div className="absolute inset-y-0 -left-px w-px bg-[#1c130c]/30" />
          <div
            className="absolute -left-1.5 size-3 rounded-full border-2 border-white shadow-xs"
            style={{ top: `${py}%`, transform: "translateY(-50%)", background: ACCENT_COLOR }}
          />
          <div
            className="absolute top-2 -translate-x-1/2 whitespace-nowrap rounded bg-[#1c130c] px-2 py-1 text-[11px] font-medium text-white shadow-md"
            style={{ left: 0 }}
          >
            {data.at(activeIdx)}
          </div>
        </div>
      </div>

      <div className="mt-2 flex justify-between text-[11px] text-stone-500 font-medium">
        {data.axis.map((lbl) => (
          <span key={lbl}>{lbl}</span>
        ))}
      </div>
    </div>
  );
}

function DigitArc({ value }: { value: number }) {
  return (
    <span className="relative inline-block h-[1em] overflow-hidden">
      <motion.span
        className="flex flex-col"
        initial={false}
        animate={{ y: `${-(10 * value)}%` }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
      >
        {Array.from({ length: 10 }, (_, a) => (
          <span key={a} className="block h-[1em] leading-none">
            {a}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function LiveVisitorsTile() {
  const { ref, tick, active } = useLoop(2400);
  const count = (2847 + Math.round(16 * Math.sin(0.9 * tick) + (tick % 5) * 2)).toLocaleString("en-US");
  const bars = Array.from({ length: 30 }, (_, t) => tick + t);

  return (
    <div ref={ref} className="flex h-full flex-col justify-between">
      <div>
        <p className={cn("flex items-center gap-2 text-[13px] font-medium", MUTED_TEXT)}>
          <span className="relative flex size-2">
            {active && <span className="absolute inset-0 animate-ping rounded-full opacity-60" style={{ background: ACCENT_COLOR }} />}
            <span className="relative size-2 rounded-full" style={{ background: ACCENT_COLOR }} />
          </span>
          Active advocates online
        </p>

        <p aria-label={`${count} active advocates online`} className="mt-3 flex text-[52px] leading-none font-medium tracking-[-0.045em] tabular-nums text-[#1c130c]">
          {count.split("").map((ch, idx) =>
            /\d/.test(ch) ? (
              <DigitArc key={count.length - idx} value={Number(ch)} />
            ) : (
              <span key={`c${idx}`}>{ch}</span>
            )
          )}
        </p>

        <p className={cn("mt-3 text-[13px]", MUTED_TEXT)}>
          <span className={cn(BODY_TEXT, "tabular-nums font-semibold")}>+{38 + (tick % 4) * 3}</span> court actions in the last 5 mins
        </p>
      </div>

      <div className="pt-8">
        <div className="flex h-14 items-end gap-[3px]" aria-hidden="true">
          <AnimatePresence mode="popLayout" initial={false}>
            {bars.map((e, idx) => (
              <motion.span
                key={e}
                layout="position"
                className={cn(
                  "flex-1 origin-bottom rounded-[1.5px] transition-colors duration-500",
                  idx === bars.length - 1 ? "" : "bg-black/[0.12]"
                )}
                style={{
                  height: `${100 * Math.max(0.12, Math.min(1, 0.48 + 0.24 * Math.sin(0.8 * e) + 0.18 * Math.sin(2.1 * e + 1) + 0.08 * Math.sin(5.3 * e)))}%`,
                  background: idx === bars.length - 1 ? ACCENT_COLOR : undefined,
                }}
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                transition={{ duration: 0.5, ease: EASE }}
              />
            ))}
          </AnimatePresence>
        </div>
        <div className={cn(NUM_CLASSES, "mt-2 flex justify-between text-[10px]", SUBTLE_TEXT)}>
          <span>30 min ago</span>
          <span>Now (Live)</span>
        </div>
      </div>
    </div>
  );
}

function AlertThresholdDial() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(72);
  const [dragging, setDragging] = useState(false);
  const animRef = useRef<{ stop: () => void } | null>(null);

  useEffect(() => {
    if (inView) {
      animRef.current = animate(0, 72, {
        duration: 1.6 * (reduce ? 0 : 1),
        ease: EASE,
        onUpdate: (v) => setVal(Math.round(v)),
      });
      return () => animRef.current?.stop();
    }
  }, [inView, reduce]);

  const angle = -135 + (val / 100) * 270;

  const updateFromPointer = (e: React.PointerEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const deg = (180 * Math.atan2(e.clientX - rect.left - rect.width / 2, rect.top + rect.height / 2 - e.clientY)) / Math.PI;
    if (Math.abs(deg) > 150) return;
    const clamped = Math.max(-135, Math.min(135, deg));
    setVal(Math.round(((clamped - -135) / 270) * 100));
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Alert threshold"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={val}
      aria-valuetext={`${val} percent`}
      onPointerDown={(e) => {
        animRef.current?.stop();
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
        updateFromPointer(e);
      }}
      onPointerMove={(e) => dragging && updateFromPointer(e)}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      className={cn(
        "relative mx-auto size-[156px] touch-none rounded-full outline-none select-none focus-visible:ring-1 focus-visible:ring-black/20",
        dragging ? "cursor-grabbing" : "cursor-grab"
      )}
    >
      {Array.from({ length: 31 }, (_, i) => {
        const tickAngle = -135 + (270 * i) / 30;
        return (
          <span
            key={i}
            className={cn(
              "absolute top-1/2 left-1/2 -mt-[3.5px] -ml-px h-[7px] w-[2px] rounded-full transition-colors duration-150",
              tickAngle <= angle + 0.01 ? "bg-black/75" : "bg-black/[0.12]"
            )}
            style={{ transform: `rotate(${tickAngle}deg) translateY(-72px)` }}
          />
        );
      })}

      <div
        className="absolute inset-[30px] rounded-full border border-black/[0.08] bg-[radial-gradient(circle_at_50%_28%,#ffffff,#e8e8e6_72%)] shadow-[inset_0_1px_0_#fff,0_12px_20px_-10px_rgba(0,0,0,0.3)] transition-transform duration-75"
        style={{ transform: `rotate(${angle}deg)` }}
      >
        <span className="absolute inset-0 rounded-full bg-[repeating-conic-gradient(rgba(0,0,0,0.07)_0deg_1.5deg,transparent_1.5deg_6deg)] [mask-image:radial-gradient(circle,transparent_62%,#000_64%)]" />
        <span className="absolute top-[7px] left-1/2 h-[13px] w-[3px] -translate-x-1/2 rounded-full" style={{ background: ACCENT_COLOR }} />
      </div>

      <span className={cn(NUM_CLASSES, "pointer-events-none absolute inset-0 flex items-center justify-center text-[13px] font-bold text-[#1c130c]")}>
        {val}%
      </span>
    </div>
  );
}

function LatencyBar({ label, lit, ms }: { label: string; lit: number; ms: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className={cn(NUM_CLASSES, "w-7 text-[11px] font-medium", MUTED_TEXT)}>{label}</span>
      <div className="grid flex-1 grid-cols-[repeat(24,minmax(0,1fr))] gap-[3px]" aria-hidden="true">
        {Array.from({ length: 24 }, (_, n) => (
          <span
            key={n}
            className={cn(
              "h-6 rounded-[2px] transition-colors duration-300",
              n >= lit ? "bg-black/[0.06]" : n >= 19 ? "" : "bg-black/75"
            )}
            style={{
              transitionDelay: `${10 * n}ms`,
              background: n < lit && n >= 19 ? ACCENT_COLOR : undefined,
            }}
          />
        ))}
      </div>
      <span className={cn(NUM_CLASSES, "w-12 text-right text-[12px] font-semibold text-[#1c130c]")}>
        {ms} ms
      </span>
    </div>
  );
}

const P50_STEPS = [9, 10, 9, 11, 8, 10];
const P95_STEPS = [20, 22, 21, 23, 19, 22];

function LatencyTile() {
  const { ref, tick } = useLoop(1800);
  const n = P50_STEPS[tick % P50_STEPS.length];
  const l = P95_STEPS[tick % P95_STEPS.length];

  return (
    <div ref={ref} className="flex flex-col gap-2.5">
      <div className="mb-4 flex items-baseline gap-2">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={n}
            className="text-[40px] leading-none font-medium tracking-[-0.04em] tabular-nums text-[#1c130c]"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            {4 * n + 2}
          </motion.span>
        </AnimatePresence>
        <span className={cn("text-[13px]", MUTED_TEXT)}>ms eCourts sync latency</span>
      </div>

      <LatencyBar label="p50" lit={n} ms={4 * n + 2} />
      <LatencyBar label="p95" lit={l} ms={4 * l + 6} />

      <div className={cn(NUM_CLASSES, "mt-1 ml-10 mr-15 flex justify-between text-[10px]", SUBTLE_TEXT)}>
        <span>0</span>
        <span>50</span>
        <span>100 ms</span>
      </div>
    </div>
  );
}

// Map Coordinates for Dotted Grid
const MAP_POINTS = [
  [[9, 16], [18, 25], [40, 49]],
  [[2, 6], [7, 15], [20, 24], [30, 33], [34, 55]],
  [[2, 6], [7, 12], [16, 18], [21, 22], [25, 25], [29, 33], [34, 55]],
  [[3, 7], [8, 12], [16, 19], [27, 27], [29, 32], [33, 53]],
  [[8, 19], [27, 28], [29, 34], [35, 49], [52, 53]],
  [[8, 18], [27, 34], [35, 49], [50, 50]],
  [[9, 17], [27, 28], [29, 32], [33, 35], [36, 48], [50, 50]],
  [[9, 16], [27, 27], [32, 34], [35, 37], [39, 47], [48, 48], [49, 50]],
  [[10, 15], [27, 33], [34, 37], [38, 47]],
  [[11, 12], [15, 15], [26, 33], [34, 36], [39, 46]],
  [[12, 14], [15, 15], [25, 34], [35, 37], [39, 41], [42, 45]],
  [[14, 14], [25, 34], [35, 35], [40, 40], [43, 44], [46, 46]],
  [[14, 15], [16, 18], [26, 35], [40, 40], [43, 44], [47, 47]],
  [[16, 20], [27, 34], [44, 46]],
  [[15, 20], [29, 34], [43, 46]],
  [[15, 22], [30, 34], [44, 49], [50, 51]],
  [[16, 22], [30, 34], [48, 50]],
  [[17, 22], [30, 33], [35, 35], [47, 50]],
  [[17, 22], [30, 33], [35, 35], [46, 51]],
  [[17, 20], [30, 33], [46, 52]],
  [[17, 20], [31, 32], [46, 51]],
  [[17, 19], [49, 51], [55, 55]],
  [[17, 18], [50, 50], [54, 54]],
  [[17, 17]],
].flatMap((e, t) => e.flatMap(([a, n]) => Array.from({ length: n - a + 1 }, (_, i) => [a + i, t])));

const MAP_HOTSPOTS = [
  [9, 7],
  [16, 6],
  [21, 18],
  [28, 4],
  [30, 5],
  [39, 10],
  [44, 14],
  [50, 7],
  [51, 20],
];

function WorldSignalMap() {
  const { ref, active } = useLoop(100000);

  return (
    <div ref={ref} className="absolute inset-x-6 top-10 bottom-20">
      <svg viewBox="0 0 560 240" className="size-full" aria-hidden="true">
        {MAP_POINTS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={10 * x + 5} cy={10 * y + 5} r="1.9" className="fill-black/[0.17]" />
        ))}
        {MAP_HOTSPOTS.map(([hx, hy], s) => (
          <g key={s}>
            {active && (
              <motion.circle
                cx={10 * hx + 5}
                cy={10 * hy + 5}
                fill="none"
                stroke={ACCENT_COLOR}
                strokeWidth="1"
                initial={{ r: 3, opacity: 0 }}
                animate={{ r: [3, 14], opacity: [0.7, 0] }}
                transition={{
                  duration: 2.4,
                  delay: 0.45 * s,
                  ease: "easeOut",
                  repeat: Infinity,
                  repeatDelay: 1.6,
                }}
              />
            )}
            <circle cx={10 * hx + 5} cy={10 * hy + 5} r="3" fill={ACCENT_COLOR} />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function BentoSignal({ className }: { className?: string }) {
  return (
    <BentoSection
      className={cn("bg-[#FAF9F7] text-[#1c130c] border-b border-stone-200", className)}
      title="Less switching. More legal work."
      lead="Everything around a matter stays connected, from the first client record to the next hearing."
      leadClassName="text-[#1c130c]/70"
    >
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Tile 0: Revenue / Recovery Chart */}
        <Tile index={0} className={cn(TILE_CLASSES, "p-6 lg:col-span-8 min-h-[380px]")}>
          <RevenueChartTile />
        </Tile>

        {/* Tile 1: Live Active Users */}
        <Tile index={1} className={cn(TILE_CLASSES, "min-h-[380px] p-6 lg:col-span-4")}>
          <LiveVisitorsTile />
        </Tile>

        {/* Tile 2: Dotted Indian & Global Court Network */}
        <Tile index={2} className={cn(TILE_CLASSES, "min-h-[320px] p-6 lg:col-span-5")}>
          <div className="flex items-baseline justify-between">
            <p className={cn("text-[13px] font-medium", MUTED_TEXT)}>Judicial Court Network</p>
            <p className={cn(NUM_CLASSES, "text-[11px] font-semibold text-[#9a6a35]")}>28 High Courts & Tribunals</p>
          </div>
          <WorldSignalMap />
          <Caption title="Live Court Grid." mutedClassName={MUTED_TEXT} className="absolute bottom-6 left-6 text-xs text-[#1c130c]">
            Real-time cause lists and bench updates sync across every Indian jurisdiction.
          </Caption>
        </Tile>

        {/* Tile 3: Alert Threshold Dial */}
        <Tile index={3} className={cn(TILE_CLASSES, "flex flex-col items-center justify-between gap-6 p-6 lg:col-span-3 min-h-[320px]")}>
          <AlertThresholdDial />
          <Caption title="Limitation Alerts." mutedClassName={MUTED_TEXT} className="text-center text-xs text-[#1c130c]">
            Set deadline thresholds to trigger automated chamber notifications.
          </Caption>
        </Tile>

        {/* Tile 4: Latency & eCourts Sync */}
        <Tile index={4} className={cn(TILE_CLASSES, "flex flex-col justify-between gap-6 p-6 lg:col-span-4 min-h-[320px]")}>
          <Caption title="Real-time Court Sync." mutedClassName={MUTED_TEXT} className="text-xs text-[#1c130c]">
            Median and 95th percentile latency across district eCourts feeds.
          </Caption>
          <LatencyTile />
        </Tile>
      </div>
    </BentoSection>
  );
}
