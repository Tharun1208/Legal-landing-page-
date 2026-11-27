"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Search,
  KeyRound,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ExternalLink,
  MessageSquare,
  Zap,
} from "lucide-react";

const framerEase = [0.22, 1, 0.36, 1] as const;

// --- Subcomponent: User Avatar with Tooltip ---
function UserAvatar({
  name,
  role,
  className = "size-5 text-[9px]",
  tone = "neutral",
}: {
  name: string;
  role?: string;
  className?: string;
  tone?: "neutral" | "accent";
}) {
  const [hovered, setHovered] = useState(false);
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
        className={`inline-grid shrink-0 place-items-center rounded-[5px] font-medium tracking-tight select-none cursor-pointer shadow-xs transition-shadow ${
          tone === "accent"
            ? "bg-[#B48652] text-white"
            : "bg-[#111820]/10 text-[#111820]"
        } ${className}`}
      >
        {initials}
      </motion.div>
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-30 whitespace-nowrap rounded-md bg-[#17324D] px-2 py-0.5 text-[10px] text-white shadow-md pointer-events-none"
          >
            <p className="font-semibold">{name}</p>
            {role && <p className="text-[9px] text-[#B48652]">{role}</p>}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Tile 1: Collaborative Document & Real-time Typing Cursor ---
function DocumentCollaborationTile() {
  const [commentResolved, setCommentResolved] = useState(false);
  const [cursorPos, setCursorPos] = useState(0);

  // Animated cursor travel between phrases
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorPos((prev) => (prev + 1) % 3);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const cursorPhrases = [
    { text: "ad-interim protection against coercive recovery", xOffset: "80%" },
    { text: "direction to quash arbitrary penalty notices", xOffset: "65%" },
    { text: "listing before the Hon'ble Division Bench", xOffset: "90%" },
  ];

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.3 }}
      className="relative w-full max-w-[460px] rounded-[10px] border border-[#D8DDD9]/90 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04),0_12px_28px_-10px_rgba(28,19,12,0.12)] overflow-hidden text-left font-sans"
    >
      {/* Workspace Top Bar */}
      <div className="flex h-10 items-center gap-2 border-b border-[#D8DDD9]/80 px-4 text-xs bg-stone-50/50">
        <span className="text-[#111820]/50">Matters</span>
        <span className="text-[#111820]/30">/</span>
        <span className="font-semibold text-[#111820] truncate">
          Aarav v. State Â· Submissions
        </span>
        <div className="ml-auto flex items-center gap-1.5">
          <UserAvatar name="Priya Sharma" role="Senior Counsel" tone="accent" className="size-5 rounded-md text-[9px]" />
          <UserAvatar name="Aditya Rao" role="Litigation Associate" className="size-5 rounded-md text-[9px]" />
          <span className="ml-1 flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
            </span>
            Live
          </span>
        </div>
      </div>

      {/* Editor Body */}
      <div className="p-5 text-[13px] leading-[1.7] text-[#111820]/80 relative min-h-[220px]">
        <div className="flex items-center justify-between pb-1 text-[11px] text-[#111820]/40 border-b border-stone-100 mb-2">
          <span className="font-mono">BENCH: HON. JUSTICE RAO</span>
          <span>STAMP: 26-NOV-2026</span>
        </div>
        <p className="text-xs font-serif text-[#111820]/60 italic mb-1.5">
          IN THE HIGH COURT OF KARNATAKA AT BENGALURU
        </p>
        <p className="text-xs text-[#111820]/75">
          1. The Petitioner respectfully submits that the impugned notice exceeds statutory jurisdiction...
        </p>

        {/* Dynamic Highlight with animated cursor */}
        <p className="mt-2.5 text-xs text-[#111820]/85">
          2. The interim prayer seeks{" "}
          <motion.span
            layout
            className="bg-[#B48652]/15 text-[#111820] px-1 py-0.5 rounded relative font-medium inline-block"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={cursorPos}
                initial={{ opacity: 0, y: 2 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -2 }}
                transition={{ duration: 0.25 }}
              >
                {cursorPhrases[cursorPos].text}
              </motion.span>
            </AnimatePresence>

            {/* Glowing Cursor line */}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 0.9, ease: "easeInOut" }}
              className="inline-block w-[2px] h-[14px] bg-[#B48652] ml-0.5 align-middle shadow-[0_0_6px_rgba(154,106,53,0.8)]"
            />

            {/* Interactive Cursor Badge */}
            <motion.span
              animate={{ y: [-1, 1, -1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="absolute -top-5 right-0 whitespace-nowrap bg-[#B48652] text-white text-[9.5px] px-1.5 py-0.5 rounded shadow-sm font-medium flex items-center gap-1 select-none"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-200" />
              Priya Sharma
            </motion.span>
          </motion.span>{" "}
          pending listed hearing.
        </p>

        {/* Live Comment Thread Popup */}
        <AnimatePresence>
          {!commentResolved ? (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: 8 }}
              transition={{ duration: 0.35, ease: framerEase }}
              className="mt-4 p-3 bg-[#F6F5F0] border border-[#D8DDD9] rounded-[8px] shadow-sm flex items-start gap-2.5 group"
            >
              <UserAvatar name="Aditya Rao" role="Associate" className="size-6 text-[10px] mt-0.5" />
              <div className="flex-1 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#111820]">Aditya Rao</span>
                  <span className="text-[10px] text-[#111820]/50">Just now</span>
                </div>
                <p className="text-[#111820]/75 text-[11.5px] leading-snug">
                  Verified against the Supreme Court 2024 precedent. Ready to file once settled.
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={() => setCommentResolved(true)}
                title="Resolve comment"
                className="p-1.5 bg-white border border-[#D8DDD9] hover:border-emerald-500 rounded text-stone-500 hover:text-emerald-700 transition-colors shadow-2xs"
              >
                <Check className="size-3.5" />
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-3 flex items-center justify-between text-[11px] text-emerald-700 bg-emerald-50/70 border border-emerald-200/80 px-3 py-1.5 rounded-[6px]"
            >
              <span className="flex items-center gap-1.5">
                <Check className="size-3 text-emerald-600" />
                Comment thread resolved by Priya Sharma
              </span>
              <button
                type="button"
                onClick={() => setCommentResolved(false)}
                className="text-[10px] underline text-emerald-800 hover:text-emerald-950 font-medium"
              >
                Undo
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// --- Tile 2: Connected Integrations with Dynamic Query Rotation ---
const ROTATING_SEARCH_TERMS = [
  "eCourts Services CIS...",
  "High Court daily board...",
  "OneDrive legal bundle...",
  "WhatsApp client dispatches...",
];

const INITIAL_APPS = [
  { id: "ecourts", name: "eCourts Services", description: "Daily cause lists & CNR auto-sync", badge: "Core", connected: true },
  { id: "highcourt", name: "High Court Benches", description: "Bench boards & daily orders", badge: "Official", connected: true },
  { id: "drive", name: "Cloud Storage", description: "Google Drive, OneDrive & Box", badge: "Vault", connected: true },
  { id: "whatsapp", name: "WhatsApp & SMS", description: "Automated client hearing alerts", badge: "Messaging", connected: false },
];

function IntegrationsTile() {
  const [apps, setApps] = useState(INITIAL_APPS);
  const [searchIndex, setSearchIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSearchIndex((prev) => (prev + 1) % ROTATING_SEARCH_TERMS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const toggleApp = (id: string) => {
    setApps((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, connected: !app.connected } : app
      )
    );
  };

  const connectedCount = apps.filter((a) => a.connected).length;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-[360px] rounded-[10px] border border-[#D8DDD9]/90 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04),0_12px_28px_-10px_rgba(28,19,12,0.12)] overflow-hidden text-left font-sans"
    >
      <div className="flex h-10 items-center justify-between border-b border-[#D8DDD9]/80 px-4 text-xs bg-stone-50/50">
        <span className="font-semibold text-[#111820]">Integrations & Registers</span>
        <motion.span
          key={connectedCount}
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-[#B48652] tabular-nums font-mono text-[11px] font-semibold bg-amber-50 px-2 py-0.5 rounded border border-amber-200"
        >
          {connectedCount} connected
        </motion.span>
      </div>

      <div className="p-3 space-y-2">
        {/* Dynamic rotating search placeholder */}
        <div className="flex h-8 items-center gap-2 rounded-[6px] bg-[#F6F5F0] px-2.5 text-xs text-[#111820]/60 border border-[#D8DDD9]/70 overflow-hidden">
          <motion.div
            animate={{ rotate: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
          >
            <Search className="size-3.5 text-[#B48652]" />
          </motion.div>
          <div className="relative flex-1 h-4 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={searchIndex}
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 text-stone-400 font-sans truncate"
              >
                {ROTATING_SEARCH_TERMS[searchIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Apps list with micro hover animations */}
        <div className="space-y-1.5 pt-1">
          {apps.map((app) => (
            <motion.div
              key={app.id}
              whileHover={{ x: 2 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-between gap-3 p-2 rounded-[6px] hover:bg-[#F6F5F0] transition-colors border border-transparent hover:border-[#D8DDD9]/60"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-[#111820]">{app.name}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-stone-100 text-stone-600 font-medium">
                    {app.badge}
                  </span>
                </div>
                <p className="text-[11px] text-[#111820]/60 truncate">{app.description}</p>
              </div>

              {/* Interactive micro toggle button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => toggleApp(app.id)}
                className={`text-[11px] font-medium px-2.5 py-1 rounded transition-all duration-300 flex items-center gap-1 ${
                  app.connected
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-300 shadow-[0_0_8px_rgba(16,185,129,0.15)]"
                    : "bg-stone-100 text-stone-600 border border-[#D8DDD9] hover:bg-stone-200"
                }`}
              >
                {app.connected ? (
                  <>
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="size-1.5 rounded-full bg-emerald-500"
                    />
                    Active
                  </>
                ) : (
                  "Connect"
                )}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// --- Tile 3: Automated Case Workflow with Traveling Light Beam ---
const WORKFLOW_STEPS = [
  { title: "Matter intake submitted", detail: "Vakalatnama & client brief logged", time: "0.1s" },
  { title: "CNR & conflict check", detail: "eCourts registry Â· No conflict found", time: "0.4s" },
  { title: "Drafting lead assigned", detail: "Assigned to Senior Counsel Priya Sharma", time: "0.2s" },
  { title: "Cause list monitor armed", detail: "Court Hall 4 notifications scheduled", time: "0.3s" },
];

function WorkflowRoutingTile() {
  const [activeStep, setActiveStep] = useState(1);

  // Auto-progressing pipeline
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev >= WORKFLOW_STEPS.length ? 1 : prev + 1));
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-[360px] rounded-[10px] border border-[#D8DDD9]/90 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04),0_12px_28px_-10px_rgba(28,19,12,0.12)] overflow-hidden text-left font-sans"
    >
      <div className="flex h-10 items-center justify-between border-b border-[#D8DDD9]/80 px-4 text-xs bg-stone-50/50">
        <span className="font-semibold text-[#111820]">Automated Matter Routing</span>
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] text-emerald-700 font-medium">Auto-trigger</span>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
        </div>
      </div>

      <div className="p-4">
        <ol className="relative space-y-4">
          {WORKFLOW_STEPS.map((step, idx) => {
            const isDone = idx < activeStep;
            const isCurrent = idx === activeStep;

            return (
              <li key={step.title} className="relative flex items-start gap-3">
                {/* Connecting Line with Traveling Pulse Animation */}
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <div className="absolute top-5 left-[11px] w-[2px] h-[calc(100%+16px)] bg-stone-200 overflow-hidden">
                    {isDone && (
                      <motion.div
                        initial={{ y: "-100%" }}
                        animate={{ y: "100%" }}
                        transition={{
                          repeat: Infinity,
                          duration: 1.4,
                          ease: "linear",
                        }}
                        className="w-full h-full bg-linear-to-b from-transparent via-emerald-500 to-transparent shadow-[0_0_6px_#10b981]"
                      />
                    )}
                  </div>
                )}

                {/* Step Circle with Micro Spring Pop */}
                <motion.div
                  animate={{
                    scale: isCurrent ? [1, 1.15, 1] : 1,
                  }}
                  transition={{ duration: 0.4 }}
                  className={`relative z-10 grid size-6 shrink-0 place-items-center rounded-full border text-[11px] transition-all duration-300 ${
                    isDone
                      ? "border-emerald-500 bg-emerald-500 text-white shadow-xs"
                      : isCurrent
                      ? "border-[#B48652] bg-white text-[#B48652] ring-3 ring-[#B48652]/20 font-bold"
                      : "border-[#D8DDD9] bg-stone-50 text-stone-400"
                  }`}
                >
                  {isDone ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    >
                      <Check className="size-3 stroke-[2.5]" />
                    </motion.div>
                  ) : (
                    idx + 1
                  )}
                </motion.div>

                {/* Step Details */}
                <div className="flex-1 min-w-0 pt-0.5">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-semibold transition-colors ${
                        isDone || isCurrent ? "text-[#111820]" : "text-stone-400"
                      }`}
                    >
                      {step.title}
                    </span>
                    <span className="text-[10px] text-stone-400 font-mono">{step.time}</span>
                  </div>
                  <p className="text-[11px] text-[#111820]/60 truncate">{step.detail}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </motion.div>
  );
}

// --- Tile 4: Metrics Curve with Drawing Path & Hover Guide ---
const METRIC_PERIODS = {
  "7d": { total: "42", label: "Hearings this week", delta: "+8% vs last week", points: [12, 18, 14, 22, 28, 35, 42] },
  "30d": { total: "148", label: "Matters actively moving", delta: "+18% this month", points: [45, 60, 58, 80, 95, 120, 148] },
  "90d": { total: "412", label: "Filings & orders tracked", delta: "+34% this quarter", points: [110, 160, 220, 290, 340, 380, 412] },
};

function AnalyticsTile() {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d">("30d");
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const data = METRIC_PERIODS[period];

  const width = 340;
  const height = 90;
  const max = Math.max(...data.points);
  const min = Math.min(...data.points);
  const range = max - min || 1;

  const pointsSvg = data.points
    .map((val, idx) => {
      const x = (idx / (data.points.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 20) - 10;
      return `${x},${y}`;
    })
    .join(" ");

  const areaSvg = `0,${height} ${pointsSvg} ${width},${height}`;

  const currentHoverPoint =
    hoverIndex !== null && hoverIndex >= 0 && hoverIndex < data.points.length
      ? {
          x: (hoverIndex / (data.points.length - 1)) * width,
          y: height - ((data.points[hoverIndex] - min) / range) * (height - 20) - 10,
          val: data.points[hoverIndex],
        }
      : null;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-[460px] rounded-[10px] border border-[#D8DDD9]/90 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04),0_12px_28px_-10px_rgba(28,19,12,0.12)] overflow-hidden text-left font-sans"
    >
      <div className="flex items-start justify-between gap-4 p-5 pb-2">
        <div>
          <p className="text-xs text-[#111820]/55">{data.label}</p>
          <div className="mt-1 flex items-baseline gap-2">
            <AnimatePresence mode="wait">
              <motion.span
                key={data.total}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="font-serif text-3xl font-bold tracking-tight text-[#111820]"
              >
                {data.total}
              </motion.span>
            </AnimatePresence>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              {data.delta}
            </span>
          </div>
        </div>

        {/* Period Selector Tabs with sliding indicator */}
        <div className="flex h-7 rounded-[6px] bg-[#F6F5F0] border border-[#D8DDD9] p-0.5 text-xs font-medium relative">
          {(["7d", "30d", "90d"] as const).map((p) => {
            const isSelected = period === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setPeriod(p);
                  setHoverIndex(null);
                }}
                className={`relative z-10 px-2.5 py-0.5 rounded-md transition-colors ${
                  isSelected
                    ? "text-[#111820] font-semibold"
                    : "text-[#111820]/60 hover:text-[#111820]"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activePeriodIndicator"
                    className="absolute inset-0 bg-white rounded-md shadow-xs"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
                  />
                )}
                <span className="relative z-20">{p}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SVG Interactive Sparkline with drawing animation */}
      <div
        className="relative px-5 pt-2 pb-5 cursor-crosshair"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const relativeX = (e.clientX - rect.left - 20) / (rect.width - 40);
          const idx = Math.min(
            data.points.length - 1,
            Math.max(0, Math.round(relativeX * (data.points.length - 1)))
          );
          setHoverIndex(idx);
        }}
        onMouseLeave={() => setHoverIndex(null)}
      >
        <svg
          key={period}
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-24 overflow-visible"
        >
          <defs>
            <linearGradient id="curveGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B48652" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#B48652" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Shaded Area */}
          <polygon points={areaSvg} fill="url(#curveGradient)" />

          {/* Animated SVG Polyline */}
          <motion.polyline
            initial={{ pathLength: 0, opacity: 0.5 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: framerEase }}
            fill="none"
            stroke="#B48652"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={pointsSvg}
          />

          {/* Terminal node with subtle glowing halo */}
          <circle
            cx={width}
            cy={height - ((data.points[data.points.length - 1] - min) / range) * (height - 20) - 10}
            r="4"
            fill="#B48652"
            stroke="#ffffff"
            strokeWidth="2"
          />

          {/* Interactive hover crosshair & dot */}
          {currentHoverPoint && (
            <g>
              <line
                x1={currentHoverPoint.x}
                y1={0}
                x2={currentHoverPoint.x}
                y2={height}
                stroke="#B48652"
                strokeWidth="1"
                strokeDasharray="2 2"
                opacity="0.6"
              />
              <circle
                cx={currentHoverPoint.x}
                cy={currentHoverPoint.y}
                r="5"
                fill="#B48652"
                stroke="#ffffff"
                strokeWidth="2"
              />
            </g>
          )}
        </svg>

        {/* Hover Tooltip Value */}
        {currentHoverPoint && (
          <div
            className="absolute -top-3 z-30 -translate-x-1/2 bg-[#17324D] text-white px-2 py-0.5 rounded text-[11px] font-mono pointer-events-none shadow-md"
            style={{ left: `${currentHoverPoint.x + 20}px` }}
          >
            {currentHoverPoint.val} matters
          </div>
        )}

        <div className="flex justify-between items-center text-[10px] text-[#111820]/45 pt-1 border-t border-stone-100">
          <span>Intake filed</span>
          <span>Bench active</span>
          <span>Disposed / Listed</span>
        </div>
      </div>
    </motion.div>
  );
}

// --- Tile Wrapper with Soft Luxury Ambient Horizon ---
function BentoTileWrapper({
  stage,
  title,
  description,
  children,
  className = "",
}: {
  stage: "sand" | "sage" | "sky" | "clay";
  title: string;
  description: string;
  children: React.ReactNode;
  className?: string;
}) {
  const bgGradients = {
    sand: "bg-[radial-gradient(ellipse_at_top,_#faf5ee_0%,_#f2e8dc_60%,_#ebdcc9_100%)]",
    sage: "bg-[radial-gradient(ellipse_at_top,_#f5f8f4_0%,_#e4ede3_60%,_#d5e4d4_100%)]",
    sky: "bg-[radial-gradient(ellipse_at_top,_#f6f9fc_0%,_#e5edf7_60%,_#d7e3f2_100%)]",
    clay: "bg-[radial-gradient(ellipse_at_top,_#fcf6f3_0%,_#f5e6df_60%,_#ebd3c9_100%)]",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, ease: framerEase }}
      className={`flex flex-col p-4 sm:p-5 group ${className}`}
    >
      <div
        className={`relative flex items-center justify-center rounded-xl p-4 sm:p-8 min-h-[360px] border border-[#D8DDD9]/80 overflow-hidden shadow-xs transition-shadow duration-300 group-hover:shadow-md ${bgGradients[stage]}`}
      >
        <span className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_0_0_1px_rgba(255,255,255,0.7)]" />
        <div className="relative z-10 w-full flex justify-center">{children}</div>
      </div>
      <div className="px-2 pt-5 pb-2">
        <h3 className="font-serif text-lg font-semibold text-[#111820] group-hover:text-[#B48652] transition-colors">
          {title}
        </h3>
        <p className="mt-1 text-sm text-[#111820]/70 leading-relaxed max-w-md">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

// --- Bottom 4 Feature Pillars with Micro Spring Interactions ---
function RoleSelectorPreview() {
  const [role, setRole] = useState("Partner");
  return (
    <div className="flex h-8 rounded-[6px] border border-[#D8DDD9] bg-white p-0.5 text-[11px] font-medium shadow-xs relative">
      {["Partner", "Associate", "Clerk"].map((r) => {
        const isCurrent = role === r;
        return (
          <button
            key={r}
            type="button"
            onClick={() => setRole(r)}
            className={`relative z-10 px-2.5 py-0.5 rounded-md transition-colors ${
              isCurrent
                ? "text-white font-semibold"
                : "text-[#111820]/60 hover:text-[#111820]"
            }`}
          >
            {isCurrent && (
              <motion.div
                layoutId="activeRoleIndicator"
                className="absolute inset-0 bg-[#17324D] rounded-md"
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
              />
            )}
            <span className="relative z-20">{r}</span>
          </button>
        );
      })}
    </div>
  );
}

function SsoPreview() {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="flex h-8 items-center gap-2 rounded-[6px] border border-[#D8DDD9] bg-white px-2.5 text-[11px] font-medium text-[#111820]/80 shadow-xs cursor-default"
    >
      <KeyRound className="size-3.5 text-[#B48652]" />
      <span>firm.saml.okta.com</span>
      <span className="bg-stone-100 text-stone-600 text-[10px] px-1.5 py-0.5 rounded font-mono">
        SSO
      </span>
    </motion.div>
  );
}

function AuditLogPreview() {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="flex h-8 items-center gap-2 rounded-[6px] border border-[#D8DDD9] bg-white px-2 text-[11px] text-[#111820]/80 shadow-xs max-w-full truncate cursor-default"
    >
      <UserAvatar name="Maya Sen" className="size-5 rounded text-[8px]" />
      <span className="truncate">
        <strong className="font-semibold text-[#111820]">Maya</strong> logged Vakalatnama
      </span>
      <span className="text-[10px] text-stone-400 tabular-nums ml-auto shrink-0 flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        2m
      </span>
    </motion.div>
  );
}

function WebhooksPreview() {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="flex h-8 items-center gap-2 rounded-[6px] border border-[#D8DDD9] bg-white px-2.5 text-[11px] font-medium shadow-xs cursor-default"
    >
      <span className="text-emerald-700 font-bold font-mono">POST</span>
      <span className="text-[#111820]/75 font-mono text-[11px]">/v1/ecourts/sync</span>
      <motion.span
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
        className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] px-1.5 py-0.2 rounded font-mono"
      >
        200 OK
      </motion.span>
    </motion.div>
  );
}

const BOTTOM_PILLARS = [
  {
    title: "Roles and granular permissions",
    description: "Grant fine-grained access to senior partners, associates, and litigation clerks.",
    preview: <RoleSelectorPreview />,
  },
  {
    title: "Enterprise Single Sign-On (SSO)",
    description: "SAML 2.0, Microsoft Entra ID, Okta, and SCIM automated role provisioning.",
    preview: <SsoPreview />,
  },
  {
    title: "Tamper-evident audit trail",
    description: "Every order view, brief download, and court change logged with immutable timestamps.",
    preview: <AuditLogPreview />,
  },
  {
    title: "Developer REST API & Webhooks",
    description: "Build custom integrations or stream live cause-list updates directly to your firm's ERP.",
    preview: <WebhooksPreview />,
  },
];

// --- Main Exported FeaturesGrid Component ---
export interface FeaturesGridProps {
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  className?: string;
}

export function FeaturesGrid({
  title = "Less switching. More legal work.",
  subtitle = "Everything around a matter stays connected, from the first client record to the next hearing.",
  eyebrow,
  className = "",
}: FeaturesGridProps) {
  return (
    <section className={`relative w-full bg-[#F6F5F0] py-20 lg:py-24 border-b border-[#D8DDD9] text-[#111820] font-sans ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header with Staggered Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: framerEase }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-3"
        >
          {eyebrow && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B48652]/10 border border-[#B48652]/20 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B48652]">
              <Sparkles className="size-3 text-[#B48652]" />
              {eyebrow}
            </div>
          )}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal leading-tight text-[#111820]">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-[#657078] leading-relaxed">
            {subtitle}
          </p>
        </motion.div>

        {/* Bento Grid Container */}
        <div className="overflow-hidden rounded-lg border border-[#D8DDD9] bg-white shadow-sm">
          {/* Top 4 Bento Tiles (12-col grid) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#D8DDD9]">
            {/* Tile 1: Document Collaboration (7 cols) */}
            <BentoTileWrapper
              stage="sky"
              title="Work together on pleadings in real time"
              description="Draft submissions, review clauses with associates, mention senior counsel, and settle drafts in one shared workspace."
              className="border-b lg:border-b-0 lg:border-r border-[#D8DDD9] lg:col-span-7"
            >
              <DocumentCollaborationTile />
            </BentoTileWrapper>

            {/* Tile 2: Integrations Hub (5 cols) */}
            <BentoTileWrapper
              stage="sand"
              title="Connect eCourts and firm tools"
              description="Bring in live daily cause lists, High Court digital registries, and cloud document vaults in one seamless sync."
              className="border-b lg:border-b-0 border-[#D8DDD9] lg:col-span-5"
            >
              <IntegrationsTile />
            </BentoTileWrapper>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#D8DDD9]">
            {/* Tile 3: Automated Workflow Routing (5 cols) */}
            <BentoTileWrapper
              stage="sage"
              title="Automate court filing & hearing workflows"
              description="Turn procedural milestones into reliable triggers that notify advocates, client contacts, and calendar diaries."
              className="border-b lg:border-b-0 lg:border-r border-[#D8DDD9] lg:col-span-5"
            >
              <WorkflowRoutingTile />
            </BentoTileWrapper>

            {/* Tile 4: Metrics & Performance (7 cols) */}
            <BentoTileWrapper
              stage="clay"
              title="See your active practice momentum"
              description="Live intelligence for partners. Monitor hearing frequencies, disposal trends, and team briefing loads across all forums."
              className="lg:col-span-7"
            >
              <AnalyticsTile />
            </BentoTileWrapper>
          </div>

          {/* Bottom 4 Feature Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D8DDD9] bg-[#F6F5F0]/60">
            {BOTTOM_PILLARS.map((pillar) => (
              <motion.div
                key={pillar.title}
                whileHover={{ backgroundColor: "rgba(255,255,255,0.7)" }}
                transition={{ duration: 0.2 }}
                className="p-6 sm:p-7 flex flex-col justify-between space-y-4"
              >
                <div className="flex h-8 items-center">{pillar.preview}</div>
                <div>
                  <h3 className="font-serif text-[15px] font-semibold text-[#111820]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#657078] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// User-specified exact example export
export function Example() {
  return <FeaturesGrid />;
}

export default FeaturesGrid;
