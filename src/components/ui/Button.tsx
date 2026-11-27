// =============================================================================
// Button — Enterprise Component
// =============================================================================
// Premium button system with 7 variants, 5 sizes, icon support, loading state,
// loading state, and full keyboard accessibility.
//
// Variants:
//   primary    → Deep Navy filled (Primary CTA)
//   accent     → Royal Blue filled (Secondary CTA)
//   secondary  → Bordered surface (Tertiary actions)
//   ghost      → Minimal text button
//   danger     → Red destructive action
//   outline    → Accent outlined
//   link       → Text link style
// =============================================================================

"use client";

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Loader2 } from "lucide-react";

const variants = {
  primary:
    "bg-[#0F172A] text-white hover:bg-[#1E293B] dark:bg-accent dark:text-white dark:hover:bg-accent-hover shadow-sm active:scale-[0.98]",
  accent:
    "bg-accent text-white hover:bg-accent-hover shadow-sm active:scale-[0.98]",
  secondary:
    "bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100 hover:border-blue-300 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-800/60 active:bg-blue-200 shadow-xs",
  ghost: "text-text-secondary hover:text-foreground hover:bg-surface-hover",
  danger:
    "bg-danger text-white hover:bg-red-500 active:bg-red-600 shadow-sm",
  outline:
    "border border-accent text-accent hover:bg-accent hover:text-white active:bg-accent-hover",
  link: "text-accent hover:text-accent-hover underline-offset-4 hover:underline p-0 h-auto",
} as const;

const sizes = {
  xs: "px-2 py-1 text-[11px] gap-1 rounded-md",
  sm: "px-3 py-1.5 text-xs gap-1.5 rounded-md",
  md: "px-4 py-2 text-sm gap-2 rounded-lg",
  lg: "px-5 py-2.5 text-sm gap-2.5 rounded-lg",
  xl: "px-6 py-3 text-base gap-3 rounded-lg",
} as const;

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      children,
      disabled,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        aria-busy={isLoading || undefined}
        className={cn(
          "inline-flex items-center justify-center font-medium",
          "transition-all duration-150 select-none",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-1",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          "active:scale-[0.98]",
          variants[variant],
          sizes[size],
          fullWidth && "w-full",
          variant === "link" && "active:scale-100",
          className
        )}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin shrink-0" />
        ) : leftIcon ? (
          <span className="shrink-0">{leftIcon}</span>
        ) : null}
        {children && <span>{children}</span>}
        {!isLoading && rightIcon && (
          <span className="shrink-0">{rightIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

// ── IconButton ─────────────────────────────────────────────────────────────
// Square icon-only button for toolbars and action bars.

export interface IconButtonProps extends Omit<ButtonProps, "leftIcon" | "rightIcon" | "children"> {
  icon: ReactNode;
  label: string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, label, size = "md", variant = "ghost", className, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        aria-label={label}
        title={label}
        className={cn(
          "inline-flex items-center justify-center shrink-0",
          "transition-all duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          variants[variant],
          sizes[size],
          "aspect-square",
          className
        )}
        {...props}
      >
        {icon}
      </button>
    );
  }
);

IconButton.displayName = "IconButton";

// ── ButtonGroup ────────────────────────────────────────────────────────────
// Groups related buttons together with connected borders.

export interface ButtonGroupProps {
  children: ReactNode;
  className?: string;
}

export function ButtonGroup({ children, className }: ButtonGroupProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center -space-x-px",
        "[&>*:first-child]:rounded-r-none [&>*:last-child]:rounded-l-none [&>*:not(:first-child):not(:last-child)]:rounded-none",
        className
      )}
    >
      {children}
    </div>
  );
}
