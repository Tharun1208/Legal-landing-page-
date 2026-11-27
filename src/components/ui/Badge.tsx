// =============================================================================
// Badge — Enterprise Component
// =============================================================================
// Premium badge/tag system for statuses, roles, counts, and metadata.
// Supports size variants, dot indicators, icons, and custom colors.
// =============================================================================

import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/utils/cn";

const variants = {
  default: "bg-surface-elevated text-text-secondary border border-border",
  primary: "bg-accent/10 text-accent border border-accent/20",
  success: "bg-success/10 text-success border border-success/20",
  warning: "bg-warning/10 text-warning border border-warning/20",
  danger: "bg-danger/10 text-danger border border-danger/20",
  info: "bg-info/10 text-info border border-info/20",
  neutral: "bg-text-muted/10 text-text-muted border border-text-muted/20",
  premium: "bg-gradient-to-r from-accent to-info text-white border-transparent",
} as const;

const sizes = {
  sm: "px-1.5 py-0.5 text-[10px] gap-1",
  md: "px-2 py-0.5 text-xs gap-1.5",
  lg: "px-2.5 py-1 text-sm gap-1.5",
} as const;

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  dot?: boolean;
  pill?: boolean;
  icon?: ReactNode;
  removable?: boolean;
  onRemove?: () => void;
}

export function Badge({
  className,
  variant = "default",
  size = "md",
  dot = false,
  pill = true,
  icon,
  removable = false,
  onRemove,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      role="status"
      className={cn(
        "inline-flex items-center font-medium",
        "transition-all duration-150",
        variants[variant],
        sizes[size],
        pill ? "rounded-full" : "rounded-md",
        removable && "pr-1",
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            variant === "success" && "bg-success",
            variant === "warning" && "bg-warning",
            variant === "danger" && "bg-danger",
            variant === "primary" && "bg-accent",
            variant === "info" && "bg-info",
            variant === "premium" && "bg-white/80",
            (variant === "default" || variant === "neutral") && "bg-text-muted"
          )}
        />
      )}
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
      {removable && onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="ml-0.5 p-0.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
          aria-label="Remove"
        >
          <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </span>
  );
}
