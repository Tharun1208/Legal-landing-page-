"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "./Container";
import { cn } from "@/utils/cn";

export interface PageHeroProps {
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
  className?: string;
}

const framerEase = [0.22, 1, 0.36, 1] as const;

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("border-b border-[#DFE2DE] bg-[#F7F7F4] py-16 sm:py-20 lg:py-24", className)}>
      <Container>
        <div className="max-w-3xl space-y-4">
          {eyebrow && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: framerEase }}
              className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#6C7379]"
            >
              {eyebrow}
            </motion.div>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: framerEase }}
            className="font-serif text-[42px] sm:text-[54px] lg:text-[64px] font-medium leading-[1.0] tracking-[-0.05em] text-[#10151B]"
          >
            {title}
          </motion.h1>
          {lead && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: framerEase }}
              className="text-[17px] sm:text-[19px] leading-[1.55] text-[#454D54]"
            >
              {lead}
            </motion.p>
          )}
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: framerEase }}
              className="pt-2"
            >
              {children}
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  );
}
