"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Scale,
  FileText,
  Building2,
  Check,
} from "lucide-react";
import { cn } from "@/utils/cn";

export interface IllustrationAgentProps {
  className?: string;
}

export function IllustrationAgent({ className = "" }: IllustrationAgentProps) {
  const [activeStep, setActiveStep] = useState<number>(0);

  // Cyclic step through the agent resolution: querying -> syncing -> answered
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className={cn(
        "relative w-full rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-sm overflow-x-auto select-none font-sans",
        className
      )}
    >
      <div className="min-w-[540px] max-w-full mx-auto flex items-center justify-between relative py-2">
        {/* ==================================================================== */}
        {/* 1. LEFT CARD: Input / Query Node (Exact Match to Screenshot)         */}
        {/* ==================================================================== */}
        <div className="relative z-10 w-[155px] sm:w-[170px] shrink-0">
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-lg border border-slate-200 bg-white p-3 sm:p-3.5 shadow-[0_4px_16px_-4px_rgba(0,0,0,0.06)] space-y-2 relative"
          >
            {/* Header: Avatar + Asker */}
            <div className="flex items-center gap-1.5">
              <div className="size-5 rounded bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-700">
                A
              </div>
              <span className="text-[11px] font-medium text-slate-500">
                Advocate asked
              </span>
            </div>

            {/* Prompt text matching screenshot styling */}
            <p className="text-[12px] sm:text-[12.5px] leading-snug text-slate-900">
              <strong className="font-semibold text-slate-900">
                How does Aarav v. State
              </strong>{" "}
              <span className="text-slate-400 font-normal">
                connect across desks?
              </span>
            </p>

            {/* Right Connector Port */}
            <div className="absolute -right-[4.5px] top-1/2 -translate-y-1/2 size-2 rounded-[2px] bg-white border border-slate-400 shadow-2xs z-20" />
          </motion.div>
        </div>

        {/* ==================================================================== */}
        {/* SVG BEZIER CURVES: Left Card -> Middle Stack                         */}
        {/* ==================================================================== */}
        <div className="w-[45px] sm:w-[55px] h-[220px] relative shrink-0 pointer-events-none">
          <svg
            className="w-full h-full overflow-visible"
            viewBox="0 0 50 220"
            fill="none"
          >
            {/* Path to Node 1 (Top: eCourts) */}
            <path
              d="M 0 110 C 25 110, 25 35, 50 35"
              stroke="#D1D5DB"
              strokeWidth="1.5"
            />
            {/* Path to Node 2 (Middle: Documents) */}
            <path
              d="M 0 110 C 25 110, 25 110, 50 110"
              stroke="#D1D5DB"
              strokeWidth="1.5"
            />
            {/* Path to Node 3 (Bottom: Client Portal) */}
            <path
              d="M 0 110 C 25 110, 25 185, 50 185"
              stroke="#D1D5DB"
              strokeWidth="1.5"
            />

            {/* Animated particles traveling along the curves */}
            <motion.circle
              r="2"
              fill="#B48652"
              animate={{
                cx: [0, 25, 50],
                cy: [110, 72, 35],
                opacity: [0, 1, 0],
              }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle
              r="2"
              fill="#17324D"
              animate={{
                cx: [0, 25, 50],
                cy: [110, 110, 110],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                delay: 0.7,
                ease: "easeInOut",
              }}
            />
            <motion.circle
              r="2"
              fill="#2F7D59"
              animate={{
                cx: [0, 25, 50],
                cy: [110, 148, 185],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                delay: 1.4,
                ease: "easeInOut",
              }}
            />
          </svg>
        </div>

        {/* ==================================================================== */}
        {/* 2. MIDDLE STACK: Source / Integration Nodes (Postgres/Notion/Linear) */}
        {/* ==================================================================== */}
        <div className="w-[145px] sm:w-[160px] flex flex-col justify-between h-[220px] shrink-0 relative z-10">
          {/* Middle Node 1: eCourts CIS */}
          <div className="relative rounded-lg border border-slate-200 bg-white p-2.5 shadow-[0_3px_12px_-3px_rgba(0,0,0,0.06)] flex items-center gap-2.5">
            {/* Left Port */}
            <div className="absolute -left-[4.5px] top-1/2 -translate-y-1/2 size-2 rounded-[2px] bg-white border border-slate-400 shadow-2xs z-20" />

            {/* Icon Box */}
            <div className="size-8 rounded-md bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
              <Scale className="size-4 text-blue-600" />
            </div>

            {/* Node Info */}
            <div className="min-w-0">
              <h4 className="font-semibold text-[11px] sm:text-xs text-slate-900 leading-tight">
                eCourts CIS
              </h4>
              <span className="text-[10px] text-slate-400 block mt-0.5">
                {activeStep === 0 ? "Querying..." : "Waiting"}
              </span>
            </div>

            {/* Right Port */}
            <div className="absolute -right-[4.5px] top-1/2 -translate-y-1/2 size-2 rounded-[2px] bg-white border border-slate-400 shadow-2xs z-20" />
          </div>

          {/* Middle Node 2: Document Dossier */}
          <div className="relative rounded-lg border border-slate-200 bg-white p-2.5 shadow-[0_3px_12px_-3px_rgba(0,0,0,0.06)] flex items-center gap-2.5">
            {/* Left Port */}
            <div className="absolute -left-[4.5px] top-1/2 -translate-y-1/2 size-2 rounded-[2px] bg-white border border-slate-400 shadow-2xs z-20" />

            {/* Icon Box */}
            <div className="size-8 rounded-md bg-stone-100 border border-stone-200 flex items-center justify-center shrink-0">
              <FileText className="size-4 text-slate-800" />
            </div>

            {/* Node Info */}
            <div className="min-w-0">
              <h4 className="font-semibold text-[11px] sm:text-xs text-slate-900 leading-tight">
                Matter Dossier
              </h4>
              <span className="text-[10px] text-slate-400 block mt-0.5">
                {activeStep === 0 ? "Reading..." : "Waiting"}
              </span>
            </div>

            {/* Right Port */}
            <div className="absolute -right-[4.5px] top-1/2 -translate-y-1/2 size-2 rounded-[2px] bg-white border border-slate-400 shadow-2xs z-20" />
          </div>

          {/* Middle Node 3: Client Portal */}
          <div className="relative rounded-lg border border-slate-200 bg-white p-2.5 shadow-[0_3px_12px_-3px_rgba(0,0,0,0.06)] flex items-center gap-2.5">
            {/* Left Port */}
            <div className="absolute -left-[4.5px] top-1/2 -translate-y-1/2 size-2 rounded-[2px] bg-white border border-slate-400 shadow-2xs z-20" />

            {/* Icon Box */}
            <div className="size-8 rounded-md bg-purple-50 border border-purple-100 flex items-center justify-center shrink-0">
              <Building2 className="size-4 text-purple-600" />
            </div>

            {/* Node Info */}
            <div className="min-w-0">
              <h4 className="font-semibold text-[11px] sm:text-xs text-slate-900 leading-tight">
                Client Portal
              </h4>
              <span className="text-[10px] text-slate-400 block mt-0.5">
                {activeStep === 0 ? "Connecting..." : "Waiting"}
              </span>
            </div>

            {/* Right Port */}
            <div className="absolute -right-[4.5px] top-1/2 -translate-y-1/2 size-2 rounded-[2px] bg-white border border-slate-400 shadow-2xs z-20" />
          </div>
        </div>

        {/* ==================================================================== */}
        {/* SVG BEZIER CURVES: Middle Stack -> Right Answer Box                  */}
        {/* ==================================================================== */}
        <div className="w-[45px] sm:w-[55px] h-[220px] relative shrink-0 pointer-events-none">
          <svg
            className="w-full h-full overflow-visible"
            viewBox="0 0 50 220"
            fill="none"
          >
            {/* Path from Node 1 to Right Box */}
            <path
              d="M 0 35 C 25 35, 25 110, 50 110"
              stroke="#D1D5DB"
              strokeWidth="1.5"
            />
            {/* Path from Node 2 to Right Box */}
            <path
              d="M 0 110 C 25 110, 25 110, 50 110"
              stroke="#D1D5DB"
              strokeWidth="1.5"
            />
            {/* Path from Node 3 to Right Box */}
            <path
              d="M 0 185 C 25 185, 25 110, 50 110"
              stroke="#D1D5DB"
              strokeWidth="1.5"
            />

            {/* Animated particles converging into the Answer box */}
            <motion.circle
              r="2"
              fill="#17324D"
              animate={{
                cx: [0, 25, 50],
                cy: [35, 72, 110],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                delay: 0.3,
                ease: "easeInOut",
              }}
            />
            <motion.circle
              r="2"
              fill="#B48652"
              animate={{
                cx: [0, 25, 50],
                cy: [110, 110, 110],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                delay: 1.0,
                ease: "easeInOut",
              }}
            />
            <motion.circle
              r="2"
              fill="#2F7D59"
              animate={{
                cx: [0, 25, 50],
                cy: [185, 148, 110],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                delay: 1.7,
                ease: "easeInOut",
              }}
            />
          </svg>
        </div>

        {/* ==================================================================== */}
        {/* 3. RIGHT CARD: Answer Box (Exact Match to Screenshot)                */}
        {/* ==================================================================== */}
        <div className="relative z-10 w-[170px] sm:w-[195px] shrink-0">
          <motion.div
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-[0_6px_20px_-4px_rgba(0,0,0,0.07)] relative min-h-[160px] sm:min-h-[175px] flex flex-col"
          >
            {/* Left Connector Port */}
            <div className="absolute -left-[4.5px] top-1/2 -translate-y-1/2 size-2 rounded-[2px] bg-white border border-slate-400 shadow-2xs z-20" />

            {/* Answer Header matching screenshot */}
            <div className="flex items-center gap-2 p-3 border-b border-slate-100 bg-white">
              <div className="size-4.5 rounded bg-black flex items-center justify-center shrink-0">
                <Sparkles className="size-2.5 text-white" />
              </div>
              <span className="font-semibold text-xs text-slate-900">Answer</span>
            </div>

            {/* Answer Body */}
            <div className="p-3 space-y-2 bg-white flex-1 flex flex-col justify-between text-xs">
              <p className="text-[11px] leading-relaxed text-slate-600">
                <strong className="font-semibold text-slate-900">
                  Aarav v. State
                </strong>{" "}
                is listed as Item #14 in Court Hall 4. All 128 pleadings indexed,
                and client notified.
              </p>

              <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[9.5px] text-slate-400 font-mono">
                <span>3 sources verified</span>
                <span className="text-emerald-600 font-medium">Synced</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function Example() {
  return <IllustrationAgent />;
}

export default IllustrationAgent;
