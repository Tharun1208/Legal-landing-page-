"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Check, Clock3, type LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

export interface FeaturesStepsItem {
  id?: string;
  title: string;
  description: string;
  time?: string;
  preview?: React.ReactNode;
  icon?: LucideIcon;
  features?: string[];
}

export interface FeaturesStepsProps {
  eyebrow?: string;
  title?: string;
  titleMuted?: string;
  description?: string;
  steps?: FeaturesStepsItem[];
  stepDuration?: number;
  holdDuration?: number;
  className?: string;
}

type StepState = "done" | "active" | "next";

const DEFAULT_STEPS: FeaturesStepsItem[] = [
  {
    id: "account",
    title: "Create your workspace",
    description: "Name the workspace and claim your firm URL. Everything else has sensible defaults.",
    time: "About 1 minute",
  },
  {
    id: "firm",
    title: "Set up your firm",
    description: "Choose your practice areas and primary courts so matters file themselves correctly.",
    time: "About 2 minutes",
  },
  {
    id: "matter",
    title: "Add your first matter",
    description: "Enter the case title and CNR once. The timeline and cause lists fill in automatically.",
    time: "About 2 minutes",
  },
  {
    id: "team",
    title: "Invite your team",
    description: "Add teammates by email and choose what each person can see and do.",
    time: "About 1 minute",
  },
];

/* -------------------------------------------------------------------------- */
/*                        Virtual Cursor & Click Animation                    */
/* -------------------------------------------------------------------------- */

function VirtualCursorClick() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 38, y: 32 }}
      animate={{
        opacity: [0, 1, 1, 1, 0],
        x: [38, 8, 2, 2, 12],
        y: [32, 10, 0, 0, -8],
        scale: [1, 1, 0.82, 1, 1],
      }}
      transition={{
        duration: 2.2,
        times: [0, 0.35, 0.65, 0.75, 1],
        ease: "easeInOut",
      }}
      className="pointer-events-none absolute -bottom-1 right-2 z-30 flex items-center justify-center select-none"
    >
      {/* Click ripple animation wave */}
      <motion.span
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{
          scale: [0.3, 2.2],
          opacity: [0, 0.8, 0],
        }}
        transition={{
          delay: 1.4,
          duration: 0.55,
          ease: "easeOut",
        }}
        className="absolute -top-1 -left-1 size-6 rounded-full border border-stone-800 bg-[#B48652]/25 pointer-events-none"
      />

      {/* Modern OS Pointer Cursor SVG */}
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
      >
        <path
          d="M4.5 3L11.5 21L14.8 13.8L22 10.5L4.5 3Z"
          fill="#111820"
          stroke="#FFFFFF"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Preview primitives                            */
/* -------------------------------------------------------------------------- */

function MockShell({
  initial,
  title,
  subtitle,
  children,
}: {
  initial: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg bg-white p-3 shadow-[0_1px_3px_rgba(28,19,12,0.06),0_6px_16px_-4px_rgba(28,19,12,0.08)] sm:p-3.5 transition-all duration-300 flex h-full flex-col justify-between w-full">
      <div className="flex items-center gap-2">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-[5px] bg-[#111820] text-[9px] font-bold text-white shadow-xs">
          {initial}
        </span>
        <div className="min-w-0">
          <div className="truncate text-[10.5px] font-semibold leading-tight text-[#111820]">
            {title}
          </div>
          <div className="truncate text-[8.5px] leading-tight text-[#111820]/45">
            {subtitle}
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-between flex-1 mt-2">{children}</div>
    </div>
  );
}

function MockField({
  label,
  value,
  state,
  right,
}: {
  label: string;
  value: string;
  state: StepState;
  right?: React.ReactNode;
}) {
  return (
    <div className="mt-2 first:mt-0">
      <div className="text-[8px] font-medium text-[#111820]/45">{label}</div>
      <div
        className={cn(
          "mt-1 flex items-center justify-between gap-2 rounded border px-2 py-1 text-[9.5px] transition-all duration-500",
          state === "next"
            ? "border-[#D8DDD9] text-[#111820]/35 bg-stone-50/50"
            : "border-[#D8DDD9] text-[#111820]/80 bg-white",
        )}
      >
        <span className="truncate">{value}</span>
        {right}
      </div>
    </div>
  );
}

function MockButton({
  state,
  idle,
  done,
}: {
  state: StepState;
  idle: string;
  done: string;
}) {
  const [clicked, setClicked] = useState(false);

  // Automatic click trigger synchronized with cursor animation
  useEffect(() => {
    if (state === "active") {
      setClicked(false);
      const timer = setTimeout(() => {
        setClicked(true);
      }, 1450);
      return () => clearTimeout(timer);
    } else if (state === "done") {
      setClicked(true);
    } else {
      setClicked(false);
    }
  }, [state]);

  const isResolved = state === "done" || clicked;

  return (
    <div className="relative mt-auto pt-2">
      <motion.div
        animate={{
          scale: isResolved ? [0.96, 1.02, 1] : 1,
        }}
        transition={{ duration: 0.25 }}
        className={cn(
          "flex w-full items-center justify-center gap-1.5 rounded-[5px] py-1.5 text-[9.5px] font-semibold transition-all duration-500 shadow-2xs relative overflow-hidden",
          state === "next"
            ? "bg-[#111820]/10 text-[#111820]/35"
            : isResolved
            ? "bg-emerald-700 text-white shadow-xs"
            : "bg-[#111820] text-white",
        )}
      >
        {isResolved && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 450, damping: 20 }}
          >
            <Check className="size-2.5 stroke-[3.5]" aria-hidden="true" />
          </motion.span>
        )}
        <span>{isResolved ? done : idle}</span>
      </motion.div>

      {/* Automatic virtual cursor glide and click on the button */}
      {state === "active" && <VirtualCursorClick />}
    </div>
  );
}

function Chip({ children, active }: { children: React.ReactNode; active?: boolean }) {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={cn(
        "rounded-full px-1.5 py-0.5 text-[8.5px] font-medium transition-all duration-300 inline-block",
        active
          ? "bg-[#111820] text-white shadow-2xs"
          : "border border-[#D8DDD9] text-[#111820]/45 bg-white",
      )}
    >
      {children}
    </motion.span>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Step Previews                                */
/* -------------------------------------------------------------------------- */

function AccountPreview({ state }: { state: StepState }) {
  return (
    <MockShell initial="ZL" title="New Chamber" subtitle="zobaylegal.com/chambers">
      <div className="my-auto py-1">
        <MockField
          label="Chamber name"
          value="Aarav & Partners"
          state={state}
          right={
            state !== "next" ? (
              <span className="flex items-center gap-1 rounded bg-emerald-50 px-1 py-0.2 text-[8px] font-semibold text-emerald-700 border border-emerald-200">
                <span className="size-1 rounded-full bg-emerald-500 animate-pulse" />
                Available
              </span>
            ) : null
          }
        />
      </div>
      <MockButton
        state={state}
        idle="Create workspace"
        done="Workspace ready"
      />
    </MockShell>
  );
}

function FirmPreview({ state }: { state: StepState }) {
  const isDone = state === "done";
  return (
    <MockShell initial="HC" title="Jurisdiction Setup" subtitle="Primary court benches">
      <div className="my-auto space-y-1.5 py-0.5">
        <div className="space-y-1">
          <div className="text-[8px] font-medium text-[#111820]/45">Practice Areas</div>
          <div className="flex flex-wrap gap-1">
            <Chip active={state !== "next"}>Commercial</Chip>
            <Chip active={state !== "next"}>Arbitration</Chip>
            <Chip active={isDone}>Litigation</Chip>
            <Chip active={isDone}>Tax</Chip>
          </div>
        </div>
        <MockField
          label="High Court Registry"
          value="Karnataka High Court (Bengaluru)"
          state={state}
        />
      </div>
      <MockButton
        state={state}
        idle="Save chamber defaults"
        done="Courts configured"
      />
    </MockShell>
  );
}

function MatterPreview({ state }: { state: StepState }) {
  return (
    <MockShell initial="01" title="Initial Matter Intake" subtitle="High Court Dispute">
      <div className="my-auto space-y-1.5 py-0.5">
        <MockField
          label="Case Title"
          value="Aarav Infra v. State of Karnataka"
          state={state}
        />
        <MockField
          label="CNR Reference"
          value="KAR-HC-2026-0042"
          state={state}
          right={
            state !== "next" ? (
              <span className="text-[8px] text-emerald-700 font-mono font-medium flex items-center gap-0.5">
                <Check className="size-2 text-emerald-600 stroke-[3]" />
                Synced
              </span>
            ) : null
          }
        />
      </div>
      <MockButton
        state={state}
        idle="Link to eCourts registry"
        done="Matter bound to cause list"
      />
    </MockShell>
  );
}

function TeamPreview({ state }: { state: StepState }) {
  return (
    <MockShell initial="TP" title="Team Access Control" subtitle="Role Permissions">
      <div className="my-auto space-y-1 py-0.5 text-[8.5px]">
        <div className="flex items-center justify-between p-1 rounded bg-stone-50 border border-stone-100">
          <div className="flex items-center gap-1.5">
            <span className="size-4 rounded-full bg-[#B48652] text-white flex items-center justify-center text-[7px] font-bold">
              PS
            </span>
            <span className="font-medium text-[#111820]">Priya Sharma</span>
          </div>
          <span className="text-stone-500 text-[8px]">Senior Partner</span>
        </div>
        <div className="flex items-center justify-between p-1 rounded bg-stone-50 border border-stone-100">
          <div className="flex items-center gap-1.5">
            <span className="size-4 rounded-full bg-stone-300 text-stone-700 flex items-center justify-center text-[7px] font-bold">
              AR
            </span>
            <span className="font-medium text-[#111820]">Aditya Rao</span>
          </div>
          <span className="text-stone-500 text-[8px]">Associate</span>
        </div>
      </div>
      <MockButton
        state={state}
        idle="Send chamber invitations"
        done="Team onboarded"
      />
    </MockShell>
  );
}

function renderPreview(step: FeaturesStepsItem, state: StepState) {
  if (step.preview) return step.preview;
  switch (step.id) {
    case "account":
      return <AccountPreview state={state} />;
    case "firm":
      return <FirmPreview state={state} />;
    case "matter":
      return <MatterPreview state={state} />;
    case "team":
      return <TeamPreview state={state} />;
    default:
      return <AccountPreview state={state} />;
  }
}

/* -------------------------------------------------------------------------- */
/*                                Status Styling                              */
/* -------------------------------------------------------------------------- */

const TINTS = [
  "bg-[radial-gradient(ellipse_at_top,_#FAF6F0_0%,_#F3EDE3_100%)]",
  "bg-[radial-gradient(ellipse_at_top,_#F5F8F4_0%,_#E8EFE6_100%)]",
  "bg-[radial-gradient(ellipse_at_top,_#F6F8FB_0%,_#E7EEF8_100%)]",
  "bg-[radial-gradient(ellipse_at_top,_#FCF7F3_0%,_#F6ECE5_100%)]",
];

const STATUS_LABEL: Record<StepState, string> = {
  done: "Step completed",
  active: "In progress",
  next: "Next up",
};

const STATUS_CLASS: Record<StepState, string> = {
  done: "text-emerald-700 font-semibold",
  active: "text-[#B48652] font-semibold",
  next: "text-[#111820]/40 font-normal",
};

function StepMarker({ index, state }: { index: number; state: StepState }) {
  if (state === "done") {
    return (
      <motion.span
        initial={{ scale: 0.7 }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 0.3 }}
        className="flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white shadow-xs"
      >
        <Check className="size-2.5 stroke-[3]" />
      </motion.span>
    );
  }

  if (state === "active") {
    return (
      <span className="relative flex size-5 shrink-0 items-center justify-center rounded-full border border-[#B48652] bg-white text-[10px] font-bold text-[#B48652] shadow-xs ring-3 ring-[#B48652]/20">
        <span className="size-1.5 rounded-full bg-[#B48652] animate-ping" />
      </span>
    );
  }

  return (
    <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-[#D8DDD9] bg-stone-50 text-[10px] text-stone-400">
      {index + 1}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Main Component                               */
/* -------------------------------------------------------------------------- */

export function FeaturesSteps({
  eyebrow,
  title,
  titleMuted,
  description,
  steps = DEFAULT_STEPS,
  stepDuration = 3200,
  holdDuration = 4500,
  className,
}: FeaturesStepsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-60px" });
  const reduce = useReducedMotion();

  const [reached, setReached] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (reduce || isPaused) return;
    if (!inView) return;

    const finished = reached >= steps.length;
    const delay = finished ? holdDuration : stepDuration;

    const timer = setTimeout(() => {
      setReached(finished ? 0 : reached + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [reached, inView, reduce, steps.length, stepDuration, holdDuration, isPaused]);

  React.useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth >= 1024) return;
    const container = document.getElementById("features-steps-scroll");
    const child = container?.children[reached] as HTMLElement | undefined;
    if (container && child) {
      const targetLeft = child.offsetLeft - (container.clientWidth - child.clientWidth) / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  }, [reached]);

  const handleStepClick = (index: number) => {
    setReached(index);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 7000);
  };

  return (
    <div ref={ref} className={cn("w-full", className)}>
      {title && (
        <div className="mb-10 max-w-2xl space-y-3">
          {eyebrow && (
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B48652]">
              {eyebrow}
            </div>
          )}
          <h2 className="font-serif text-[28px] font-normal leading-[1.1] tracking-[-0.03em] text-[#111820] sm:text-[36px]">
            {title}
            {titleMuted && (
              <span className="mt-1 block text-[#111820]/35">{titleMuted}</span>
            )}
          </h2>
          {description && (
            <p className="max-w-xl text-[14px] leading-relaxed text-[#111820]/60">
              {description}
            </p>
          )}
        </div>
      )}

      {/* 4-Step Interactive Board */}
      <div className="overflow-hidden rounded-2xl border border-[#D8DDD9]/90 bg-white shadow-sm">
        <div
          id="features-steps-scroll"
          className="flex flex-row overflow-x-auto snap-x snap-mandatory lg:grid lg:grid-cols-4 lg:overflow-visible"
        >
          {steps.map((step, index) => {
            const state: StepState =
              index < reached ? "done" : index === reached ? "active" : "next";
            const isDone = state === "done";
            const isActive = state === "active";

            return (
              <motion.div
                key={step.id ?? step.title}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25 }}
                onClick={() => handleStepClick(index)}
                className={cn(
                  "min-w-[82%] sm:min-w-[60%] snap-center lg:min-w-0 flex flex-col border-r border-[#D8DDD9]/80 p-4 last:border-r-0 sm:p-5 cursor-pointer transition-colors duration-300 group relative",
                  isActive ? "bg-stone-50/40" : "hover:bg-[#F6F5F0]/70",
                )}
              >
                {/* Uniform-Height Tinted App Preview */}
                <div
                  className={cn(
                    "rounded-xl p-3 sm:p-3.5 transition-all duration-700 relative overflow-hidden h-[230px] sm:h-[240px] flex items-center justify-center",
                    TINTS[index % TINTS.length],
                    state === "next"
                      ? "opacity-65 saturate-50"
                      : "opacity-100 saturate-100",
                    isActive
                      ? "ring-2 ring-[#B48652]/35 shadow-[0_0_20px_rgba(154,106,53,0.12)]"
                      : "ring-1 ring-stone-200/60 shadow-xs",
                  )}
                >
                  {renderPreview(step, state)}
                </div>

                {/* Status Row: Perfectly Aligned Step Status & Contained Connector Line */}
                <div className="mt-5 flex items-center gap-2">
                  <StepMarker index={index} state={state} />

                  <span
                    className={cn(
                      "text-[11px] shrink-0 transition-colors duration-500",
                      STATUS_CLASS[state],
                    )}
                  >
                    {STATUS_LABEL[state]}
                  </span>

                  {/* Clean connector line contained strictly within the card */}
                  {index < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block relative h-px flex-1 rounded-full bg-stone-200 overflow-hidden"
                    >
                      <motion.span
                        className="absolute inset-0 origin-left rounded-full bg-emerald-600"
                        initial={false}
                        animate={{ scaleX: isDone ? 1 : 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                      />
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-serif text-[16px] font-semibold leading-snug tracking-tight text-[#111820] group-hover:text-[#B48652] transition-colors">
                  {step.title}
                </h3>
                <p className="mt-1 text-[11.5px] leading-relaxed text-[#111820]/65">
                  {step.description}
                </p>

                {/* Time Indicator with clock hover tick */}
                <div className="mt-auto flex items-center gap-1.5 pt-3 text-[10.5px] text-[#111820]/50">
                  <motion.div
                    whileHover={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 0.4 }}
                  >
                    <Clock3 className="size-3 text-[#B48652]" strokeWidth={2} aria-hidden="true" />
                  </motion.div>
                  <span>{step.time ?? "About 1 minute"}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default FeaturesSteps;
