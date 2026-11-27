"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}

export type TextRevealProps = {
  text: string;
  className?: string;
  delay?: number;
  as?: "p" | "h1" | "h2" | "h3" | "h4" | "span";
};

export function TextReveal({
  text,
  className,
  delay = 0,
  as: Tag = "p",
}: TextRevealProps) {
  const words = text.split(" ");
  const reduce = useReducedMotion();

  return (
    <Tag className={cn("flex flex-wrap", className)}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.5,
            delay: delay + index * 0.05,
            ease: [0.23, 1, 0.32, 1],
          }}
          className="mr-[0.28em] inline-block will-change-transform"
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}

// Prestige UI Example export
export function Example() {
  return (
    <TextReveal
      as="h2"
      text="Ship interfaces that feel considered."
      className="text-3xl font-medium"
    />
  );
}

export default TextReveal;
