import React from "react";
import Link from "next/link";
import { cn } from "@/utils/cn";

export interface MarketingButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "light" | "blue" | "outline" | "gold";
  href?: string;
  children: React.ReactNode;
}

export function MarketingButton({
  variant = "primary",
  href,
  children,
  className,
  ...props
}: MarketingButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center min-h-[42px] px-[18px] py-[11px] text-[13px] font-semibold rounded-[5px] transition-all duration-200 hover:-translate-y-[1px] active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    primary: "bg-[#10151B] text-white hover:bg-[#1a232c] border border-[#10151B]",
    light: "bg-white text-[#10151B] border border-[#DFE2DE] hover:bg-[#F7F7F4]",
    blue: "bg-[#163E63] text-white border border-[#163E63] hover:bg-[#1b4b77]",
    outline: "bg-transparent text-[#10151B] border border-[#DFE2DE] hover:border-[#10151B]",
    gold: "bg-[#B58852] text-white border border-[#B58852] hover:bg-[#9d7442]",
  };

  const finalClass = cn(baseClasses, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={finalClass}>
        {children}
      </Link>
    );
  }

  return (
    <button className={finalClass} {...props}>
      {children}
    </button>
  );
}
