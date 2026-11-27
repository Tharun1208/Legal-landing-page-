"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { cn } from "@/utils/cn";

export interface ScrollFillProps {
  text: string;
  className?: string;
  containerClassName?: string;
  ghostColor?: string;
  activeColor?: string;
}

interface WordProps {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  ghostColor: string;
  activeColor: string;
}

function Word({ children, progress, range, ghostColor, activeColor }: WordProps) {
  // Smoothly illuminate opacity from 0 (faint grey ghost showing) to 1 (full active ink)
  const opacity = useTransform(progress, range, [0, 1]);

  return (
    <span className="relative inline-block mr-[0.28em] last:mr-0 select-text">
      {/* Ghost layer: Soft muted light grey unrevealed word */}
      <span className={cn("select-none font-normal", ghostColor)} aria-hidden="true">
        {children}
      </span>

      {/* Active layer: Deep dark ink word that reveals smoothly on scroll */}
      <motion.span
        style={{ opacity }}
        className={cn("absolute inset-0 font-normal", activeColor)}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function ScrollFill({
  text,
  className,
  containerClassName,
  ghostColor = "text-[#CBD5E1]",
  activeColor = "text-[#0E1B38]",
}: ScrollFillProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll position across the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.35"],
  });

  const words = text.split(" ");
  const total = words.length;

  return (
    <div
      ref={containerRef}
      className={cn("py-24 sm:py-32 lg:py-40 bg-white border-b border-stone-100", containerClassName)}
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-12">
        <p
          className={cn(
            "font-sans text-3xl sm:text-4xl md:text-5xl lg:text-[52px] leading-[1.3] sm:leading-[1.28] lg:leading-[1.24] tracking-[-0.02em] font-normal text-left",
            className
          )}
        >
          {words.map((word, idx) => {
            const start = idx / total;
            const end = Math.min(1, start + 1.25 / total);

            return (
              <Word
                key={idx}
                progress={scrollYProgress}
                range={[start, end]}
                ghostColor={ghostColor}
                activeColor={activeColor}
              >
                {word}
              </Word>
            );
          })}
        </p>
      </div>
    </div>
  );
}

export function Example() {
  return (
    <ScrollFill
      text="Most teams lose a day a week to status meetings, scattered docs and handoffs nobody owns. We built one place where plans, specs and code stay connected."
      className="max-w-3xl text-4xl font-medium tracking-tight"
    />
  );
}

export default ScrollFill;
