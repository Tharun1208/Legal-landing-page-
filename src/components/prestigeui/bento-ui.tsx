"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/utils/cn";

export const EASE = [0.16, 1, 0.3, 1] as const;

interface DigitProps {
  digit: number;
  trend: number;
  reduce: boolean;
}

function Digit({ digit, trend, reduce }: DigitProps) {
  const [state, setState] = useState({ digit, offset: 10 + digit, snap: true });

  if (state.digit !== digit) {
    let offset = state.offset;
    if (offset < 5 || offset > 24) offset = 10 + state.digit;

    const diff = (d: number, target: number, trendDir: number) => {
      if (d === target) return 0;
      const fwd = (target - d + 10) % 10;
      const bwd = (d - target + 10) % 10;
      return trendDir === 1 ? fwd : trendDir === -1 ? -bwd : fwd <= bwd ? fwd : -bwd;
    };

    setState({
      digit,
      offset: reduce ? 10 + digit : offset + diff(state.digit, digit, trend),
      snap: reduce,
    });
  }

  return (
    <span className="relative inline-flex h-[1em] w-[calc(1ch+var(--digit-track,0em))] justify-center overflow-hidden">
      <motion.span
        className="absolute top-0 flex w-[1ch] flex-col will-change-transform"
        initial={false}
        animate={{ y: `${-state.offset}em` }}
        transition={state.snap ? { duration: 0 } : { duration: 0.5, ease: EASE }}
        onAnimationComplete={() =>
          setState((prev) =>
            prev.offset === 10 + prev.digit ? prev : { ...prev, offset: 10 + prev.digit, snap: true }
          )
        }
      >
        {Array.from({ length: 30 }, (_, r) => (
          <span key={r} className="flex h-[1em] w-[1ch] items-center justify-center">
            {r % 10}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function RollingNumber({ value, className }: { value: number; className?: string }) {
  const reduce = useReducedMotion() ?? false;
  const [prev, setPrev] = useState({ value, trend: 0 });

  if (prev.value !== value) {
    setPrev({ value, trend: Math.sign(value - prev.value) || 0 });
  }

  const digits = String(value).split("").map(Number);

  return (
    <span className={cn("inline-flex tabular-nums", className)}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="inline-flex">
        {digits.map((d, i) => (
          <Digit key={digits.length - 1 - i} digit={d} trend={prev.trend} reduce={reduce} />
        ))}
      </span>
    </span>
  );
}

export function BentoSection({
  title,
  lead,
  className,
  leadClassName,
  children,
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  className?: string;
  leadClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={cn("w-full px-4 py-20 font-sans sm:px-6 lg:px-8 lg:py-28", className)}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-[32ch] text-center sm:mb-16">
          <h2 className="text-[2.25rem] leading-[1.08] font-normal tracking-[-0.035em] sm:text-[3rem] font-serif text-[#1c130c]">
            {title}
          </h2>
          {lead && (
            <p className={cn("mt-3 text-sm sm:text-base text-stone-600 font-sans leading-relaxed", leadClassName)}>
              {lead}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

export function Caption({
  title,
  children,
  className,
  mutedClassName,
}: {
  title: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  mutedClassName?: string;
}) {
  return (
    <p className={cn("max-w-[34ch] text-[14px] leading-[1.5] font-medium text-pretty", className)}>
      {title} <span className={cn("font-normal", mutedClassName)}>{children}</span>
    </p>
  );
}

export function Tile({
  index = 0,
  className,
  children,
}: {
  index?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={cn("group/tile relative isolate overflow-hidden rounded-xl", className)}
      initial={!reduce && { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: 0.06 * index, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function useLoop(interval: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const timer = window.setInterval(() => setTick((t) => t + 1), interval);
    return () => window.clearInterval(timer);
  }, [inView, reduce, interval]);

  return { ref, tick, active: inView && !reduce };
}
