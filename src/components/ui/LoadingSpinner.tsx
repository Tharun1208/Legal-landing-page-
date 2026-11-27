// =============================================================================
// LoadingSpinner Component
// =============================================================================
// Animated loading spinner with customizable size and label.
// =============================================================================

import { cn } from "@/utils/cn";
import { Loader2 } from "lucide-react";

const sizeMap = {
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-8 w-8",
  xl: "h-12 w-12",
} as const;

export interface LoadingSpinnerProps {
  /** Size preset. */
  size?: keyof typeof sizeMap;
  /** Accessible label for screen readers. */
  label?: string;
  /** Optional text displayed below the spinner. */
  text?: string;
  /** If true, centers the spinner in the container. */
  centered?: boolean;
  className?: string;
}

export function LoadingSpinner({
  size = "md",
  label = "Loading",
  text,
  centered = false,
  className,
}: LoadingSpinnerProps) {
  const content = (
    <div
      className={cn(
        "flex flex-col items-center gap-3",
        centered && "items-center justify-center",
        className
      )}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <Loader2
        className={cn(
          "animate-spin text-accent-blue",
          sizeMap[size]
        )}
      />
      {text && (
        <p className="text-sm text-text-muted">{text}</p>
      )}
      <span className="sr-only">{label}</span>
    </div>
  );

  if (centered) {
    return (
      <div className="flex items-center justify-center min-h-[200px] w-full">
        {content}
      </div>
    );
  }

  return content;
}
