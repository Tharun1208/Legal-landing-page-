"use client";

import * as React from "react";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useTransform,
  useInView,
  animate,
  MotionConfig,
} from "framer-motion";
import {
  MapPin,
  Download,
  KeyRound,
  Laptop,
  UserRound,
  ScrollText,
  Check,
  X,
} from "lucide-react";
import { cn } from "@/utils/cn";

const EASE = [0.16, 1, 0.3, 1] as const;
const GLIDE = [0.65, 0, 0.35, 1] as const;
const noop = () => () => {};

const PILLAR_KEYS = ["speed", "customize", "scale", "security", "analytics"] as const;
type PillarKey = (typeof PILLAR_KEYS)[number];

function useTurnTimer(
  duration: number,
  { playing, run, onDone }: { playing: boolean; run: number; onDone: () => void },
) {
  const [state, setState] = React.useState({ run: -1, t: 0 });
  const onDoneRef = React.useRef(onDone);
  React.useLayoutEffect(() => {
    onDoneRef.current = onDone;
  });

  React.useEffect(() => {
    if (!playing) return;
    const start = performance.now();
    const timer = window.setInterval(() => {
      const elapsed = Math.min(duration, performance.now() - start);
      setState({ run, t: elapsed });
      if (elapsed >= duration) {
        window.clearInterval(timer);
        onDoneRef.current();
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, [playing, run, duration]);

  if (!playing) return duration;
  return state.run === run ? state.t : 0;
}

function RollingDigit({ value }: { value: number }) {
  return (
    <span className="relative inline-block h-[1em] overflow-hidden">
      <motion.span
        className="flex flex-col"
        initial={false}
        animate={{ y: `${-(10 * value)}%` }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className="block h-[1em] leading-none">
            {i}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function RollingText({ text, className }: { text: string; className?: string }) {
  const chars = text.split("");
  return (
    <span className={cn("inline-flex leading-none tabular-nums", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex">
        {chars.map((char, i) =>
          /\d/.test(char) ? (
            <RollingDigit key={chars.length - i} value={Number(char)} />
          ) : (
            <span key={chars.length - i} className="block h-[1em] leading-none">
              {char}
            </span>
          ),
        )}
      </span>
    </span>
  );
}

function Switcher({
  index,
  items,
  className,
}: {
  index: number;
  items: React.ReactNode[];
  className?: string;
}) {
  return (
    <span className={cn("inline-grid", className)}>
      {items.map((item, i) => {
        const isCurrent = i === index;
        return (
          <motion.span
            key={i}
            aria-hidden={!isCurrent}
            initial={false}
            animate={{ opacity: isCurrent ? 1 : 0, y: isCurrent ? 0 : i < index ? -3 : 3 }}
            transition={
              isCurrent
                ? { duration: 0.45, delay: 0.08, ease: EASE }
                : { duration: 0.2, ease: EASE }
            }
            className="col-start-1 row-start-1 inline-flex min-w-0 items-center gap-1.5 whitespace-nowrap"
          >
            {item}
          </motion.span>
        );
      })}
    </span>
  );
}

function InitialsAvatar({ name, className }: { name: string; className?: string }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
  return (
    <span
      className={cn(
        "grid size-6 shrink-0 place-items-center rounded-[6px] bg-foreground/[0.07] text-[10px] font-semibold text-foreground/70",
        className,
      )}
    >
      {initials}
    </span>
  );
}

const CARD_SHELL =
  "rounded-[8px] border border-black/[0.08] bg-card text-left text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06),0_16px_32px_-18px_rgba(0,0,0,0.35)] dark:border-white/[0.08] dark:shadow-[0_14px_30px_-16px_rgba(0,0,0,0.7)]";

function projectPoint(x: number, y: number, z: number, scale: number): [number, number] {
  return [(x - y) * 0.8660254 * scale, (x + y) * 0.5 * scale - z * scale];
}

const toSvgPath = (pts: [number, number][]) =>
  `M ${pts.map(([px, py]) => `${px.toFixed(1)} ${py.toFixed(1)}`).join(" L ")} Z`;

function makePrismFaces(
  x: number,
  y: number,
  w: number,
  h: number,
  zBottom: number,
  zTop: number,
  scale: number,
) {
  return {
    top: toSvgPath([
      projectPoint(x, y, zTop, scale),
      projectPoint(x + w, y, zTop, scale),
      projectPoint(x + w, y + h, zTop, scale),
      projectPoint(x, y + h, zTop, scale),
    ]),
    left: toSvgPath([
      projectPoint(x, y + h, zTop, scale),
      projectPoint(x + w, y + h, zTop, scale),
      projectPoint(x + w, y + h, zBottom, scale),
      projectPoint(x, y + h, zBottom, scale),
    ]),
    right: toSvgPath([
      projectPoint(x + w, y, zTop, scale),
      projectPoint(x + w, y + h, zTop, scale),
      projectPoint(x + w, y + h, zBottom, scale),
      projectPoint(x + w, y, zBottom, scale),
    ]),
  };
}

const INACTIVE_FACE_COLORS = {
  top: "fill-card dark:fill-[#46464d]",
  left: "fill-[color-mix(in_oklab,var(--color-card)_91%,black)] dark:fill-[#333338]",
  right: "fill-[color-mix(in_oklab,var(--color-card)_81%,black)] dark:fill-[#26262a]",
  edge: "stroke-black/[0.09] dark:stroke-white/[0.12]",
};

const ACTIVE_FACE_COLORS = {
  top: "fill-[color-mix(in_oklab,var(--color-foreground)_72%,var(--color-card))] dark:fill-foreground",
  left: "fill-[color-mix(in_oklab,var(--color-foreground)_90%,var(--color-card))] dark:fill-[color-mix(in_oklab,var(--color-foreground)_84%,black)]",
  right: "fill-foreground dark:fill-[color-mix(in_oklab,var(--color-foreground)_68%,black)]",
};

function computeBoundingBox(points: [number, number, number][], scale: number, pad = 2) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const pt of points) {
    const [px, py] = projectPoint(pt[0], pt[1], pt[2], scale);
    minX = Math.min(minX, px);
    maxX = Math.max(maxX, px);
    minY = Math.min(minY, py);
    maxY = Math.max(maxY, py);
  }
  return {
    x: Math.floor(minX - pad),
    y: Math.floor(minY - pad),
    w: Math.ceil(maxX - minX + 2 * pad),
    h: Math.ceil(maxY - minY + 2 * pad),
  };
}

function IsoCanvas({
  box,
  className,
  children,
}: {
  box: { x: number; y: number; w: number; h: number };
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn("relative shrink-0 select-none", className)}
      style={{ width: box.w, height: box.h }}
    >
      {children}
    </div>
  );
}

/* ── Tile 1: Speed / Trace Timeline ── */
const CITIES = [
  {
    city: "Bengaluru",
    spans: [
      { label: "eCourts cache", start: 0, end: 2, note: "Hit" },
      { label: "High Court auth", start: 2, end: 6 },
      { label: "Cause list query", start: 6, end: 24 },
      { label: "Dockets render", start: 24, end: 36 },
    ],
  },
  {
    city: "New Delhi",
    spans: [
      { label: "eCourts cache", start: 0, end: 2, note: "Hit" },
      { label: "Supreme Court auth", start: 2, end: 7 },
      { label: "Cause list query", start: 7, end: 27 },
      { label: "Dockets render", start: 27, end: 39 },
    ],
  },
  {
    city: "Mumbai",
    spans: [
      { label: "eCourts cache", start: 0, end: 3, note: "Hit" },
      { label: "High Court auth", start: 3, end: 8 },
      { label: "Cause list query", start: 8, end: 31 },
      { label: "Dockets render", start: 31, end: 44 },
    ],
  },
];

function SpeedTile({
  turn,
}: {
  turn: { playing: boolean; run: number; onDone: () => void };
}) {
  const cityData = CITIES[turn.run % CITIES.length];
  const totalMs = cityData.spans[cityData.spans.length - 1].end;
  const traceDuration = 450 + 48 * totalMs;
  const progress = useTurnTimer(traceDuration + 1200, turn);
  const isPlaying = turn.playing;
  const motionVal = useMotionValue(totalMs);
  const roundedMs = useTransform(motionVal, (v) => Math.round(v));

  React.useEffect(() => {
    if (!isPlaying) {
      motionVal.set(totalMs);
      return;
    }
    motionVal.set(0);
    const controls = animate(motionVal, totalMs, {
      duration: (48 * totalMs) / 1000,
      delay: 0.45,
      ease: "linear",
    });
    return () => controls.stop();
  }, [isPlaying, turn.run, totalMs, motionVal]);

  const isComplete = !isPlaying || progress >= traceDuration;

  return (
    <div className={cn(CARD_SHELL, "w-full max-w-[440px] overflow-hidden")}>
      <div className="flex h-10 items-center gap-2 border-b border-border px-4 text-[12px]">
        <span className="rounded-[4px] bg-foreground/[0.06] px-1.5 py-px text-[10.5px] font-semibold text-foreground/70">
          CNR
        </span>
        <span className="font-medium font-mono text-xs">/ecourts/live-sync</span>
        <span className="ml-auto flex items-center gap-1 text-foreground/50">
          <MapPin className="size-3.5" strokeWidth={2} />
          <Switcher
            index={turn.run % CITIES.length}
            className="justify-items-end"
            items={CITIES.map((c) => (
              <span key={c.city}>{c.city}</span>
            ))}
          />
        </span>
      </div>

      <div className="px-4 pt-3 pb-3.5">
        <div className="relative ml-[92px] h-4 text-[10px] text-foreground/40 tabular-nums">
          <span>0ms</span>
          <span className="absolute left-[33%] -translate-x-1/2">20ms</span>
          <span className="absolute left-[66%] -translate-x-1/2">40ms</span>
          <span className="absolute right-0">60ms</span>
        </div>

        <div className="space-y-1.5">
          {cityData.spans.map((span) => {
            const leftPct = (span.start / 60) * 100;
            const widthPct = ((span.end - span.start) / 60) * 100;
            return (
              <div key={span.label} className="flex items-center gap-2 text-[11px]">
                <span className="w-[84px] shrink-0 truncate text-foreground/70">
                  {span.label}
                </span>
                <div className="relative h-4 flex-1 overflow-hidden rounded-[4px] bg-foreground/[0.03]">
                  <motion.div
                    className="absolute top-0 bottom-0 rounded-[3px] bg-foreground/[0.14]"
                    initial={false}
                    animate={{
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                      opacity: isComplete ? 1 : 0.6,
                    }}
                    transition={{ duration: 0.45, ease: EASE }}
                  />
                  {span.note && (
                    <span className="absolute left-2 top-0 text-[9px] font-semibold text-emerald-600 dark:text-emerald-400">
                      {span.note}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-border pt-2 text-[11.5px]">
          <span className="text-foreground/55">Cause List Latency</span>
          <span className="font-semibold tabular-nums text-foreground">
            {isComplete ? (
              `${totalMs}ms`
            ) : (
              <motion.span>{roundedMs as any}</motion.span>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── Tile 2: Customize / 3D Layer Stack ── */
const PALETTES = [
  {
    name: "Ink",
    fill: "bg-[#18181b] dark:bg-[#f4f4f5]",
    ink: "text-white dark:text-[#18181b]",
    tint: "bg-[#18181b]/10 dark:bg-white/15",
  },
  {
    name: "Cobalt",
    fill: "bg-[#2f6bff]",
    ink: "text-white",
    tint: "bg-[#2f6bff]/15",
  },
  {
    name: "Ember",
    fill: "bg-[#e5582b]",
    ink: "text-white",
    tint: "bg-[#e5582b]/15",
  },
  {
    name: "Forest",
    fill: "bg-[#2f6b4f]",
    ink: "text-white",
    tint: "bg-[#2f6b4f]/15 dark:bg-[#3f8a66]/25",
  },
];

function LayerLayer({
  index,
  lifted,
  tag,
  children,
}: {
  index: number;
  lifted: boolean;
  tag: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className="absolute inset-0 [transform-style:preserve-3d]"
      initial={false}
      animate={{ z: lifted ? 48 * index : 1.5 * index }}
      transition={{ duration: 0.8, ease: GLIDE, delay: lifted ? 0.06 * index : (2 - index) * 0.05 }}
    >
      {children}
      <motion.span
        className="absolute bottom-[7px] left-[6px] rounded-[3px] bg-foreground px-1 py-px text-[8px] font-medium whitespace-nowrap text-background"
        initial={false}
        animate={{ opacity: lifted ? 1 : 0 }}
        transition={{ duration: lifted ? 0.4 : 0.2, delay: lifted ? 0.35 + 0.06 * index : 0, ease: EASE }}
      >
        {tag}
      </motion.span>
    </motion.div>
  );
}

function CustomizeTile({
  turn,
  reduce,
  onPick,
}: {
  turn: { playing: boolean; run: number; onDone: () => void };
  reduce: boolean;
  onPick: () => void;
}) {
  const [selectedIdx, setSelectedIdx] = React.useState(0);
  const elapsed = useTurnTimer(3300, turn);
  const activeColorIdx = (selectedIdx + turn.run) % PALETTES.length;
  const isLifted = turn.playing && elapsed >= 250 && elapsed < 2150;
  const palette = PALETTES[activeColorIdx];

  return (
    <div className="flex flex-col items-center">
      <div
        className="relative h-[232px] w-[244px] shrink-0 scale-[0.74] [perspective:1400px] @min-[200px]:scale-[0.82] @min-[224px]:scale-[0.92] @min-[244px]:scale-100"
        aria-hidden="true"
      >
        <div
          className="absolute top-[54px] left-[26px] h-[144px] w-[192px] [transform-style:preserve-3d]"
          style={{ transform: "rotateX(46deg) rotateZ(-28deg)" }}
        >
          {/* Base Layout */}
          <LayerLayer index={0} lifted={isLifted} tag="Layout">
            <div className="absolute inset-0 overflow-hidden rounded-[8px] border border-black/[0.08] bg-card shadow-[0_24px_30px_-12px_rgba(0,0,0,0.35)] dark:border-white/[0.1]">
              <div className="absolute inset-y-0 left-0 w-[44px] border-r border-border bg-foreground/[0.025]" />
              <div className="absolute inset-x-0 top-0 h-[24px] border-b border-border" />
              {[38, 50, 62].map((top) => (
                <span
                  key={top}
                  className="absolute left-[8px] h-[4px] w-[26px] rounded-[2px] bg-foreground/[0.1]"
                  style={{ top }}
                />
              ))}
            </div>
          </LayerLayer>

          {/* Dockets & Fields */}
          <LayerLayer index={1} lifted={isLifted} tag="Dockets">
            <div className="absolute inset-0 overflow-hidden rounded-[8px] border border-dashed border-foreground/20 bg-background/50">
              <div className="absolute top-[34px] left-[54px] right-[10px] space-y-1.5">
                <div className="h-[14px] rounded-[2px] bg-foreground/[0.07]" />
                <div className="h-[28px] rounded-[2px] bg-foreground/[0.04]" />
              </div>
            </div>
          </LayerLayer>

          {/* Advocate Branding */}
          <LayerLayer index={2} lifted={isLifted} tag="Branding">
            <div className="absolute inset-0 rounded-[8px] border border-foreground/[0.15] bg-background/80 p-2">
              <div className="flex items-center justify-between">
                <span className={cn("h-3 w-8 rounded-[2px] transition-colors duration-300", palette.fill)} />
                <span className="size-2 rounded-full bg-emerald-500" />
              </div>
            </div>
          </LayerLayer>
        </div>
      </div>

      <div className="mt-2 flex items-center gap-1.5 rounded-full border border-border bg-background p-1 shadow-xs">
        {PALETTES.map((pal, idx) => (
          <button
            key={pal.name}
            type="button"
            onClick={() => {
              setSelectedIdx(idx);
              onPick();
            }}
            aria-label={pal.name}
            className={cn(
              "size-5 rounded-full transition-transform hover:scale-110",
              pal.fill,
              idx === activeColorIdx && "ring-2 ring-foreground ring-offset-2",
            )}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Tile 3: Scale / Isometric Rising Blocks ── */
function calcCapacity(t: number) {
  const norm = Math.min(1, Math.max(0, t));
  const wave = 0.02 * Math.sin(19 * norm) * (1 - norm) * norm * 4;
  return 10 * Math.round((1200 + 17220 * (norm * norm * (3 - 2 * norm) + wave)) / 10);
}

const SCALE_POINTS: [number, number][] = [
  [1, 1],
  [0, 1],
  [1, 0],
  [1, 2],
  [2, 1],
  [0, 0],
  [2, 2],
  [0, 2],
  [2, 0],
];
const SCALE_BOX = computeBoundingBox([[-0.42, -0.42, 0.92], [4.26, -0.42, 0], [-0.42, 4.26, 0], [4.26, 4.26, -0.95]], 28);

function ScaleTile({
  turn,
}: {
  turn: { playing: boolean; run: number; onDone: () => void };
}) {
  const elapsed = useTurnTimer(4600, turn);
  const reqVal = calcCapacity((elapsed - 300) / 3000);

  return (
    <IsoCanvas box={SCALE_BOX} className="scale-[0.84] @min-[212px]:scale-[0.92] @min-[236px]:scale-100">
      <svg
        aria-hidden="true"
        viewBox={`${SCALE_BOX.x} ${SCALE_BOX.y} ${SCALE_BOX.w} ${SCALE_BOX.h}`}
        width={SCALE_BOX.w}
        height={SCALE_BOX.h}
        className="absolute inset-0 overflow-visible"
      >
        <g strokeWidth="0.75" strokeLinejoin="round">
          {SCALE_POINTS.map(([i, j], idx) => {
            const h = idx < 3 ? 0.92 : idx < 6 ? 0.6 : 0.3;
            const faces = makePrismFaces(1.42 * i, 1.42 * j, 1, 1, 0, h, 28);
            return (
              <g key={idx}>
                <path d={faces.left} className={cn(INACTIVE_FACE_COLORS.left, INACTIVE_FACE_COLORS.edge)} />
                <path d={faces.right} className={cn(INACTIVE_FACE_COLORS.right, INACTIVE_FACE_COLORS.edge)} />
                <path d={faces.top} className={cn(INACTIVE_FACE_COLORS.top, INACTIVE_FACE_COLORS.edge)} />
              </g>
            );
          })}
        </g>
      </svg>
      <div className="absolute bottom-2 left-2 flex items-baseline gap-1 text-xs">
        <span className="font-semibold tabular-nums text-foreground">
          <RollingText text={reqVal.toLocaleString("en-US")} />
        </span>
        <span className="text-[10px] text-foreground/50">matters synced/s</span>
      </div>
    </IsoCanvas>
  );
}

/* ── Tile 4: Security & Access Control ── */
const SECURITY_CASES = [
  {
    name: "Priya Sharma",
    role: "Senior Partner",
    device: "Chambers MacBook, Bengaluru",
    verdicts: ["pass", "pass", "pass", "pass"],
    outcome: "Full docket unlocked",
  },
  {
    name: "Aarav Gupta",
    role: "Associate",
    device: "Office PC, Court Hall",
    verdicts: ["pass", "pass", "fail", "pass"],
    outcome: "Restricted matter locked",
  },
  {
    name: "Corporate Client",
    role: "Client View",
    device: "Client Portal, Mumbai",
    verdicts: ["pass", "pass", "pass", "pass"],
    outcome: "Shared records visible",
  },
];

const SECURITY_RULES = [
  { icon: KeyRound, label: "Signed in with 2FA / SSO" },
  { icon: Laptop, label: "Chamber-verified device" },
  { icon: UserRound, label: "Matter clearance policy" },
  { icon: ScrollText, label: "Logged to audit trail" },
];

function SecurityTile({
  turn,
}: {
  turn: { playing: boolean; run: number; onDone: () => void };
}) {
  const duration = 650 + 520 * SECURITY_RULES.length + 1100;
  const elapsed = useTurnTimer(duration, turn);
  const activeCase = SECURITY_CASES[turn.run % SECURITY_CASES.length];
  const isFinished = elapsed >= 650 + 520 * SECURITY_RULES.length + 150;

  return (
    <div className={cn(CARD_SHELL, "w-full max-w-[340px] overflow-hidden")}>
      <div className="flex h-10 items-center justify-between border-b border-border px-4 text-[12px]">
        <span className="font-medium">Chamber Access Check</span>
        <span className="text-foreground/45 text-[11px]">Policy: Confidential</span>
      </div>

      <div className="grid border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <InitialsAvatar name={activeCase.name} className="size-8 rounded-[7px] text-[11px]" />
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-1.5 text-[12.5px] font-medium">
              {activeCase.name}
              <span className="rounded-[4px] bg-foreground/[0.06] px-1 text-[10px] leading-[15px] font-medium text-foreground/60">
                {activeCase.role}
              </span>
            </span>
            <span className="mt-0.5 flex items-center gap-1 text-[11px] text-foreground/50">
              <Download className="size-3" strokeWidth={2} />
              Export cause_schedule.pdf
            </span>
          </span>
          <span className="text-right text-[10.5px] leading-[1.35] text-foreground/45 max-w-[90px] truncate">
            {activeCase.device}
          </span>
        </div>
      </div>

      <ul className="px-2 py-1">
        {SECURITY_RULES.map((rule, idx) => {
          const state = elapsed >= 650 + (idx + 1) * 520 ? 2 : elapsed >= 650 + 520 * idx ? 1 : 0;
          const verdict = activeCase.verdicts[idx];
          const Icon = rule.icon;
          return (
            <li key={rule.label} className="relative flex h-8 items-center gap-2.5 px-2 text-[12px]">
              <span className="relative grid size-6 shrink-0 place-items-center rounded-[6px] bg-foreground/[0.05] text-foreground/55">
                <Icon className="size-3.5" strokeWidth={1.75} />
              </span>
              <span className="relative flex-1 truncate text-foreground/80">{rule.label}</span>
              <span className="relative w-[64px] shrink-0 text-right text-[11px]">
                {state === 0 ? (
                  <span className="text-foreground/30">Pending</span>
                ) : state === 1 ? (
                  <span className="text-foreground/70">Checking</span>
                ) : verdict === "pass" ? (
                  <span className="inline-grid size-[18px] place-items-center rounded-[5px] bg-foreground text-background">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                ) : (
                  <span className="inline-grid size-[18px] place-items-center rounded-[5px] bg-[#d4463e] text-white">
                    <X className="size-3" strokeWidth={3} />
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="flex h-10 items-center border-t border-border bg-foreground/[0.015] px-4 text-[12px]">
        {isFinished ? (
          <span className="flex items-center gap-2">
            <span
              className={cn(
                "font-medium",
                activeCase.verdicts.includes("fail") ? "text-[#c23b33]" : "text-emerald-700",
              )}
            >
              {activeCase.verdicts.includes("fail") ? "Denied" : "Authorized"}
            </span>
            <span className="text-foreground/55 text-[11.5px]">{activeCase.outcome}</span>
          </span>
        ) : (
          <span className="text-foreground/45 text-[11.5px]">Verifying {SECURITY_RULES.length} policy rules...</span>
        )}
      </div>
    </div>
  );
}

/* ── Tile 5: Analytics & Growth Isometric Chart ── */
const MONTH_DATA = [
  { month: "May", value: 1120 },
  { month: "Jun", value: 1265 },
  { month: "Jul", value: 1410 },
  { month: "Aug", value: 1642 },
  { month: "Sep", value: 1812 },
  { month: "Oct", value: 2140 },
];
const ANALYTICS_BOX = computeBoundingBox(
  [
    [-0.6, -0.6, 0],
    [(MONTH_DATA.length - 1) * 1.9 + 1.6, -0.6, 0],
    [-0.6, 2.35, 0],
    [(MONTH_DATA.length - 1) * 1.9 + 1.6, 2.35, -1.05],
    ...MONTH_DATA.map((d, i) => [1.9 * i, 0, (d.value / 2140) * 3.2] as [number, number, number]),
  ],
  26,
);

function AnalyticsTile({
  turn,
  reduce,
}: {
  turn: { playing: boolean; run: number; onDone: () => void };
  reduce: boolean;
}) {
  const [hoverIndex, setHoverIndex] = React.useState<number | null>(null);
  const activeIdx = hoverIndex ?? MONTH_DATA.length - 1;
  const currentMonth = MONTH_DATA[activeIdx];
  const prevMonth = MONTH_DATA[activeIdx - 1];
  const delta = prevMonth ? ((currentMonth.value - prevMonth.value) / prevMonth.value) * 100 : null;

  return (
    <div className="flex flex-col items-center justify-between gap-4">
      <div className="w-full flex items-center justify-between px-2">
        <div>
          <span className="text-xs text-foreground/50">Disposed & Recovered Matters</span>
          <div className="flex items-baseline gap-2 mt-0.5">
            <span className="text-2xl font-bold font-serif tabular-nums text-foreground">
              {currentMonth.value.toLocaleString("en-US")}
            </span>
            {delta !== null && (
              <span className="text-xs font-semibold text-emerald-700">
                +{delta.toFixed(1)}% vs {prevMonth.month}
              </span>
            )}
          </div>
        </div>
        <span className="text-xs text-foreground/50 font-medium">{currentMonth.month} 2026</span>
      </div>

      <IsoCanvas box={ANALYTICS_BOX} className="scale-[0.8] @min-[300px]:scale-[0.9] @min-[340px]:scale-100">
        <svg
          viewBox={`${ANALYTICS_BOX.x} ${ANALYTICS_BOX.y} ${ANALYTICS_BOX.w} ${ANALYTICS_BOX.h}`}
          width={ANALYTICS_BOX.w}
          height={ANALYTICS_BOX.h}
          className="absolute inset-0 overflow-visible"
          role="img"
          aria-label="Active Matters Growth"
          onPointerLeave={() => setHoverIndex(null)}
        >
          <g strokeWidth="0.75" strokeLinejoin="round">
            {MONTH_DATA.map((item, idx) => {
              const h = (item.value / 2140) * 3.2;
              const faces = makePrismFaces(1.9 * idx, 0, 1, 1, 0, h, 26);
              const isActive = idx === activeIdx;
              const colors = isActive ? ACTIVE_FACE_COLORS : INACTIVE_FACE_COLORS;
              return (
                <g
                  key={item.month}
                  onPointerEnter={() => setHoverIndex(idx)}
                  className="cursor-pointer"
                >
                  <path d={faces.left} className={cn(colors.left, INACTIVE_FACE_COLORS.edge, "transition-[fill] duration-300")} />
                  <path d={faces.right} className={cn(colors.right, INACTIVE_FACE_COLORS.edge, "transition-[fill] duration-300")} />
                  <path d={faces.top} className={cn(colors.top, INACTIVE_FACE_COLORS.edge, "transition-[fill] duration-300")} />
                </g>
              );
            })}
          </g>
        </svg>
      </IsoCanvas>
    </div>
  );
}

/* ── Tile Wrapper Shell ── */
const TILE_STYLES: Record<PillarKey, string> = {
  speed: "[--c:#c9dcf3] [--d:#2f5d94]",
  customize: "[--c:#f5d2bb] [--d:#9a4a24]",
  scale: "[--c:#c9e2d3] [--d:#2f6b4f]",
  security: "[--c:#f1e4b3] [--d:#8a6d1c]",
  analytics: "[--c:#c4e2e2] [--d:#1f6680]",
};

function PillarTileShell({
  id,
  caption,
  tileRef,
  onHoverPlay,
  className,
  children,
}: {
  id: PillarKey;
  caption: { title: string; description: string };
  tileRef?: (node: HTMLDivElement | null) => void;
  onHoverPlay?: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      ref={tileRef}
      data-pillar={id}
      onPointerEnter={onHoverPlay}
      className={cn(
        "group/tile flex min-w-0 flex-col p-3",
        "[--wall:var(--c)] [--horizon:color-mix(in_oklab,var(--c)_55%,white)] [--floor:color-mix(in_oklab,var(--c)_82%,white)] [--key:color-mix(in_oklab,var(--c)_35%,white)] [--tint:color-mix(in_oklab,var(--c)_45%,transparent)] dark:[--wall:color-mix(in_oklab,var(--d)_22%,#0f0f10)] dark:[--horizon:color-mix(in_oklab,var(--d)_32%,#141415)] dark:[--floor:color-mix(in_oklab,var(--d)_25%,#111112)] dark:[--key:color-mix(in_oklab,var(--d)_42%,#18181a)] dark:[--tint:color-mix(in_oklab,var(--d)_30%,transparent)]",
        TILE_STYLES[id],
        "relative isolate before:pointer-events-none before:absolute before:inset-x-0 before:bottom-0 before:h-[136px] before:-z-10 before:origin-bottom before:scale-y-0 before:bg-[linear-gradient(to_top,var(--tint),transparent)] before:opacity-0 before:transition-[scale,opacity] before:duration-500 before:ease-[cubic-bezier(0.16,1,0.3,1)] hover:before:scale-y-100 hover:before:opacity-100 border-black/[0.07] dark:border-white/[0.07]",
        className,
      )}
      initial={false}
    >
      <div className="relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden rounded-[14px] bg-[radial-gradient(ellipse_at_center,var(--floor),var(--horizon))] p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)] dark:shadow-none">
        <div className="@container relative flex w-full justify-center">{children}</div>
      </div>
      <div className="px-3 pt-5 pb-3 sm:px-4 sm:pt-6 sm:pb-4">
        <h3 className="text-[17px] font-serif font-medium tracking-tight text-foreground">{caption.title}</h3>
        <p className="mt-1.5 max-w-[46ch] text-[13.5px] leading-[1.55] text-pretty text-foreground/65 font-sans">
          {caption.description}
        </p>
      </div>
    </motion.div>
  );
}

const DEFAULT_CAPTIONS: Record<PillarKey, { title: string; description: string }> = {
  speed: {
    title: "eCourts Live Trace",
    description: "Every cause list, bench update, and order syncs within milliseconds.",
  },
  customize: {
    title: "Chamber Workspaces",
    description: "Configure dockets, custom dispute categories, and advocate teams.",
  },
  scale: {
    title: "Multi-Court Scale",
    description: "Built to handle thousands of active matters across Indian tribunals.",
  },
  security: {
    title: "Confidentiality & Privileges",
    description: "Granular partner/associate role policies with an immutable audit log.",
  },
  analytics: {
    title: "Chamber Intelligence",
    description: "Track disposal rates, hearing recovery, and billed hours month by month.",
  },
};

type FeaturesPillarsProps = {
  title?: React.ReactNode;
  titleMuted?: React.ReactNode;
  captions?: Partial<Record<PillarKey, { title: string; description: string }>>;
  className?: string;
};

export function FeaturesPillars({
  title = "Five capabilities built for modern legal chambers.",
  titleMuted = "Everything connects around the matter.",
  captions,
  className,
}: FeaturesPillarsProps) {
  const reduce = useReducedMotion() ?? false;
  const mergedCaptions = { ...DEFAULT_CAPTIONS, ...captions };
  const [state, setState] = React.useState<{
    active: PillarKey | null;
    last: number;
    runs: Record<PillarKey, number>;
    visible: PillarKey[];
  }>({
    active: null,
    last: -1,
    runs: { speed: 0, customize: 0, scale: 0, security: 0, analytics: 0 },
    visible: [],
  });

  const tileRefs = React.useRef<Partial<Record<PillarKey, HTMLDivElement | null>>>({});

  const playPillar = React.useCallback((key: PillarKey, force = false) => {
    setState((prev) =>
      prev.active !== key || force
        ? {
            ...prev,
            active: key,
            last: PILLAR_KEYS.indexOf(key),
            runs: { ...prev.runs, [key]: prev.runs[key] + 1 },
          }
        : prev,
    );
  }, []);

  const stopPillar = React.useCallback((key: PillarKey) => {
    setState((prev) => (prev.active === key ? { ...prev, active: null } : prev));
  }, []);

  const getTurn = (key: PillarKey) => ({
    playing: !reduce && state.active === key,
    run: state.runs[key],
    onDone: () => stopPillar(key),
  });

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={cn(
          "relative w-full bg-white px-4 py-20 font-sans text-foreground sm:px-6 lg:px-8 lg:py-28",
          className,
        )}
      >
        <div className="mx-auto max-w-[1240px]">
          <motion.div
            className="mx-auto mb-12 max-w-[36ch] text-center sm:mb-16"
            initial={!reduce ? { opacity: 0, y: 16 } : undefined}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <h2 className="font-serif text-[32px] sm:text-[44px] leading-[1.1] font-normal tracking-tight text-balance text-[#1c130c]">
              {title}{" "}
              <span className="block font-serif text-[#1c130c]/50 sm:inline">
                {titleMuted}
              </span>
            </h2>
          </motion.div>

          <div className="overflow-hidden rounded-[20px] border border-black/[0.08] bg-card shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
            <div className="grid lg:grid-cols-12">
              <PillarTileShell
                id="speed"
                caption={mergedCaptions.speed}
                className="border-b lg:col-span-6 lg:border-r"
                tileRef={(el) => {
                  tileRefs.current.speed = el;
                }}
                onHoverPlay={() => playPillar("speed")}
              >
                <SpeedTile turn={getTurn("speed")} />
              </PillarTileShell>

              <PillarTileShell
                id="customize"
                caption={mergedCaptions.customize}
                className="border-b lg:col-span-3 lg:border-r"
                tileRef={(el) => {
                  tileRefs.current.customize = el;
                }}
                onHoverPlay={() => playPillar("customize", true)}
              >
                <CustomizeTile
                  turn={getTurn("customize")}
                  reduce={reduce}
                  onPick={() => playPillar("customize", true)}
                />
              </PillarTileShell>

              <PillarTileShell
                id="scale"
                caption={mergedCaptions.scale}
                className="border-b lg:col-span-3"
                tileRef={(el) => {
                  tileRefs.current.scale = el;
                }}
                onHoverPlay={() => playPillar("scale")}
              >
                <ScaleTile turn={getTurn("scale")} />
              </PillarTileShell>

              <PillarTileShell
                id="security"
                caption={mergedCaptions.security}
                className="border-b lg:col-span-5 lg:border-r lg:border-b-0"
                tileRef={(el) => {
                  tileRefs.current.security = el;
                }}
                onHoverPlay={() => playPillar("security")}
              >
                <SecurityTile turn={getTurn("security")} />
              </PillarTileShell>

              <PillarTileShell
                id="analytics"
                caption={mergedCaptions.analytics}
                className="lg:col-span-7"
                tileRef={(el) => {
                  tileRefs.current.analytics = el;
                }}
                onHoverPlay={() => playPillar("analytics")}
              >
                <AnalyticsTile turn={getTurn("analytics")} reduce={reduce} />
              </PillarTileShell>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export function Example() {
  return <FeaturesPillars />;
}
