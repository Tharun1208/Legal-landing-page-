"use client";

import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/utils/cn";

export interface ImageContainerProps {
  src: string;
  alt: string;
  /** Aspect ratio string such as "16/10", "16/9", "4/3", "3/2" */
  aspectRatio?: string;
  objectFit?: "cover" | "contain";
  objectPosition?: string;
  priority?: boolean;
  className?: string;
  fallback?: React.ReactNode;
}

/**
 * Standard ImageContainer adhering to Zobay Legal PRD v3.0 Section 5.
 * Enforces controlled dimensions, responsive behavior, aspect ratio preservation,
 * and reliable fallback presentation.
 */
export function ImageContainer({
  src,
  alt,
  aspectRatio = "16/10",
  objectFit = "cover",
  objectPosition = "center",
  priority = false,
  className,
  fallback,
}: ImageContainerProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Convert "16/10" format into CSS aspect-ratio value
  const formattedAspect = aspectRatio.replace(":", "/");

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-md border border-[#DFE2DE] bg-[#EEF0ED] transition-all",
        className
      )}
      style={{ aspectRatio: formattedAspect }}
    >
      {!hasError ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
          className={cn(
            "transition-opacity duration-300",
            isLoading ? "opacity-0" : "opacity-100",
            objectFit === "contain" ? "object-contain" : "object-cover"
          )}
          style={{ objectPosition }}
          onLoad={() => setIsLoading(false)}
          onError={() => setHasError(true)}
        />
      ) : fallback ? (
        <div className="absolute inset-0 flex items-center justify-center p-4">
          {fallback}
        </div>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F7F7F4] p-4 text-center text-[#6C7379]">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#163E63]">
            Zobay Legal Preview
          </div>
          <p className="mt-1 text-xs text-[#6C7379] line-clamp-2">{alt}</p>
        </div>
      )}
    </div>
  );
}
