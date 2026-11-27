import React from "react";
import { cn } from "@/utils/cn";

export interface SectionHeadingProps {
  kicker?: string;
  heading: string;
  lead?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  kicker,
  heading,
  lead,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-3",
        align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-2xl",
        className
      )}
    >
      {kicker && (
        <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#6C7379]">
          {kicker}
        </div>
      )}
      <h2 className="font-serif text-[32px] sm:text-[40px] lg:text-[46px] font-medium leading-[1.05] tracking-[-0.04em] text-[#10151B]">
        {heading}
      </h2>
      {lead && (
        <p className="text-[16px] sm:text-[17px] leading-[1.55] text-[#6C7379]">
          {lead}
        </p>
      )}
    </div>
  );
}
