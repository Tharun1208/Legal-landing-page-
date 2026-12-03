"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, Scale, FileText, Building2, Check } from "lucide-react";
import { cn } from "@/utils/cn";

export interface IllustrationRouterProps {
  className?: string;
  askerInitial?: string;
  askerName?: string;
  queryBold?: string;
  queryLight?: string;
  node1Title?: string;
  node1Status?: string;
  node2Title?: string;
  node2Status?: string;
  node3Title?: string;
  node3Status?: string;
  answerTitle?: string;
  answerSummary?: string;
  answerFooterLeft?: string;
  answerFooterRight?: string;
}

export function IllustrationRouter({
  className = "",
  askerInitial = "A",
  askerName = "Advocate asked",
  queryBold = "How does Aarav v. State",
  queryLight = "connect across desks?",
  node1Title = "eCourts CIS",
  node1Status = "Waiting",
  node2Title = "Matter Dossier",
  node2Status = "Waiting",
  node3Title = "Client Portal",
  node3Status = "Waiting",
  answerTitle = "Answer",
  answerSummary = "Aarav v. State is listed as Item #14 in Court Hall 4. All 128 pleadings indexed, and client notified.",
  answerFooterLeft = "3 sources verified",
  answerFooterRight = "Synced",
}: IllustrationRouterProps) {
  const [pulseKey, setPulseKey] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPulseKey((prev) => prev + 1);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className={cn(
        "relative w-full rounded-2xl border border-slate-200/90 bg-[#FBFBFA] p-4 sm:p-6 md:p-8 lg:p-10 shadow-sm font-sans select-none overflow-hidden",
        className
      )}
    >
      {/* Responsive scaled container so the full diagram fits without horizontal scrolling */}
      <div className="w-full overflow-hidden py-0 sm:py-4 flex justify-center items-center h-[165px] sm:h-auto">
        <div className="w-[660px] shrink-0 flex items-center justify-between relative px-3 py-4 origin-center scale-[0.5] sm:scale-[0.78] md:scale-100">
          {/* ==================================================================== */}
          {/* 1. LEFT CARD: Input Query Node                                       */}
          {/* ==================================================================== */}
          <div className="relative z-10 w-[165px] shrink-0">
            <motion.div
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-[0_2px_12px_rgba(0,0,0,0.05)] space-y-2 relative"
            >
              {/* Asker Header */}
              <div className="flex items-center gap-1.5">
                <div className="size-5 rounded bg-slate-100 border border-slate-200/80 flex items-center justify-center text-[10px] font-bold text-slate-700">
                  {askerInitial}
                </div>
                <span className="text-[11px] font-medium text-slate-500">
                  {askerName}
                </span>
              </div>

              {/* Question Text */}
              <p className="text-[12px] leading-snug text-slate-900">
                <strong className="font-semibold text-slate-900 block">
                  {queryBold}
                </strong>
                <span className="text-slate-400 font-normal">
                  {queryLight}
                </span>
              </p>

              {/* Connector Port (Right Edge) */}
              <div className="absolute -right-[4px] top-1/2 -translate-y-1/2 size-2 rounded-[2px] bg-white border border-slate-400 shadow-2xs z-20" />
            </motion.div>
          </div>

          {/* ==================================================================== */}
          {/* SVG CONNECTORS: Left -> Middle                                       */}
          {/* ==================================================================== */}
          <div className="w-[60px] h-[210px] relative shrink-0 pointer-events-none">
            <svg
              className="w-full h-full overflow-visible"
              viewBox="0 0 60 210"
              preserveAspectRatio="none"
              fill="none"
            >
              {/* Path 1: To Top Node */}
              <path
                d="M 0 105 C 30 105, 30 35, 60 35"
                stroke="#D1D5DB"
                strokeWidth="1.25"
              />
              {/* Path 2: To Middle Node */}
              <path
                d="M 0 105 L 60 105"
                stroke="#D1D5DB"
                strokeWidth="1.25"
              />
              {/* Path 3: To Bottom Node */}
              <path
                d="M 0 105 C 30 105, 30 175, 60 175"
                stroke="#D1D5DB"
                strokeWidth="1.25"
              />

              {/* Smooth Animated Traveling Light Pulses */}
              <motion.circle
                key={`l1-${pulseKey}`}
                r="2.5"
                fill="#B48652"
                animate={{
                  cx: [0, 30, 60],
                  cy: [105, 70, 35],
                  opacity: [0, 1, 0],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle
                key={`l2-${pulseKey}`}
                r="2.5"
                fill="#17324D"
                animate={{
                  cx: [0, 30, 60],
                  cy: [105, 105, 105],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 0.6,
                  ease: "easeInOut",
                }}
              />
              <motion.circle
                key={`l3-${pulseKey}`}
                r="2.5"
                fill="#2F7D59"
                animate={{
                  cx: [0, 30, 60],
                  cy: [105, 140, 175],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 1.2,
                  ease: "easeInOut",
                }}
              />
            </svg>
          </div>

          {/* ==================================================================== */}
          {/* 2. MIDDLE STACK: Source / Integration Nodes                          */}
          {/* ==================================================================== */}
          <div className="w-[155px] flex flex-col justify-between h-[210px] shrink-0 relative z-10">
            {/* Top Node */}
            <div className="relative rounded-xl border border-slate-200 bg-white p-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex items-center gap-2.5">
              <div className="absolute -left-[4px] top-1/2 -translate-y-1/2 size-2 rounded-[2px] bg-white border border-slate-400 shadow-2xs z-20" />

              <div className="size-8 rounded-lg bg-blue-50/80 border border-blue-100 flex items-center justify-center shrink-0">
                <Scale className="size-4 text-blue-600" />
              </div>

              <div className="min-w-0">
                <h4 className="font-semibold text-xs text-slate-900 leading-tight truncate">
                  {node1Title}
                </h4>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  {node1Status}
                </span>
              </div>

              <div className="absolute -right-[4px] top-1/2 -translate-y-1/2 size-2 rounded-[2px] bg-white border border-slate-400 shadow-2xs z-20" />
            </div>

            {/* Middle Node */}
            <div className="relative rounded-xl border border-slate-200 bg-white p-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex items-center gap-2.5">
              <div className="absolute -left-[4px] top-1/2 -translate-y-1/2 size-2 rounded-[2px] bg-white border border-slate-400 shadow-2xs z-20" />

              <div className="size-8 rounded-lg bg-stone-100 border border-stone-200 flex items-center justify-center shrink-0">
                <FileText className="size-4 text-slate-800" />
              </div>

              <div className="min-w-0">
                <h4 className="font-semibold text-xs text-slate-900 leading-tight truncate">
                  {node2Title}
                </h4>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  {node2Status}
                </span>
              </div>

              <div className="absolute -right-[4px] top-1/2 -translate-y-1/2 size-2 rounded-[2px] bg-white border border-slate-400 shadow-2xs z-20" />
            </div>

            {/* Bottom Node */}
            <div className="relative rounded-xl border border-slate-200 bg-white p-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex items-center gap-2.5">
              <div className="absolute -left-[4px] top-1/2 -translate-y-1/2 size-2 rounded-[2px] bg-white border border-slate-400 shadow-2xs z-20" />

              <div className="size-8 rounded-lg bg-purple-50/80 border border-purple-100 flex items-center justify-center shrink-0">
                <Building2 className="size-4 text-purple-600" />
              </div>

              <div className="min-w-0">
                <h4 className="font-semibold text-xs text-slate-900 leading-tight truncate">
                  {node3Title}
                </h4>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  {node3Status}
                </span>
              </div>

              <div className="absolute -right-[4px] top-1/2 -translate-y-1/2 size-2 rounded-[2px] bg-white border border-slate-400 shadow-2xs z-20" />
            </div>
          </div>

          {/* ==================================================================== */}
          {/* SVG CONNECTORS: Middle -> Right                                      */}
          {/* ==================================================================== */}
          <div className="w-[60px] h-[210px] relative shrink-0 pointer-events-none">
            <svg
              className="w-full h-full overflow-visible"
              viewBox="0 0 60 210"
              preserveAspectRatio="none"
              fill="none"
            >
              {/* Path 1: From Top Node */}
              <path
                d="M 0 35 C 30 35, 30 105, 60 105"
                stroke="#D1D5DB"
                strokeWidth="1.25"
              />
              {/* Path 2: From Middle Node */}
              <path
                d="M 0 105 L 60 105"
                stroke="#D1D5DB"
                strokeWidth="1.25"
              />
              {/* Path 3: From Bottom Node */}
              <path
                d="M 0 175 C 30 175, 30 105, 60 105"
                stroke="#D1D5DB"
                strokeWidth="1.25"
              />

              {/* Animated Light Pulses Converging to Answer */}
              <motion.circle
                key={`r1-${pulseKey}`}
                r="2.5"
                fill="#17324D"
                animate={{
                  cx: [0, 30, 60],
                  cy: [35, 70, 105],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 0.3,
                  ease: "easeInOut",
                }}
              />
              <motion.circle
                key={`r2-${pulseKey}`}
                r="2.5"
                fill="#B48652"
                animate={{
                  cx: [0, 30, 60],
                  cy: [105, 105, 105],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 0.9,
                  ease: "easeInOut",
                }}
              />
              <motion.circle
                key={`r3-${pulseKey}`}
                r="2.5"
                fill="#2F7D59"
                animate={{
                  cx: [0, 30, 60],
                  cy: [175, 140, 105],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 1.5,
                  ease: "easeInOut",
                }}
              />
            </svg>
          </div>

          {/* ==================================================================== */}
          {/* 3. RIGHT CARD: Complete Answer Box (Unclipped, fully self-contained) */}
          {/* ==================================================================== */}
          <div className="relative z-10 w-[190px] shrink-0">
            <motion.div
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-[0_4px_18px_rgba(0,0,0,0.06)] relative flex flex-col"
            >
              {/* Connector Port (Left Edge) */}
              <div className="absolute -left-[4px] top-1/2 -translate-y-1/2 size-2 rounded-[2px] bg-white border border-slate-400 shadow-2xs z-20" />

              {/* Answer Header matching Prestige UI screenshot */}
              <div className="flex items-center gap-2 px-3.5 py-2.5 border-b border-slate-100 bg-white">
                <div className="size-5 rounded bg-black flex items-center justify-center shrink-0">
                  <Sparkles className="size-3 text-white" />
                </div>
                <span className="font-semibold text-xs text-slate-900">
                  {answerTitle}
                </span>
              </div>

              {/* Answer Body */}
              <div className="p-3.5 space-y-3 bg-white flex-1 flex flex-col justify-between">
                <p className="text-[11.5px] leading-relaxed text-slate-700 font-normal">
                  {answerSummary}
                </p>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span>{answerFooterLeft}</span>
                  <span className="text-emerald-600 font-medium flex items-center gap-0.5">
                    <Check className="size-3" />
                    <span>{answerFooterRight}</span>
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Example() {
  return <IllustrationRouter />;
}

export default IllustrationRouter;
