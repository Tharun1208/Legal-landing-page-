"use client";

import React from "react";
import { MeshGradient } from "@paper-design/shaders-react";
import { cn } from "@/utils/cn";

export interface ShaderBackdropProps {
  className?: string;
}

/**
 * Zobay Legal editorial mesh shader backdrop powered by @paper-design/shaders-react,
 * tuned to deep midnight navy (#0B1622 / #17324D) and warm brass (#B48652 / #D8A76B).
 */
export function ShaderBackdrop({ className }: ShaderBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("absolute inset-0 z-0 overflow-hidden bg-[#0B1622] pointer-events-none select-none", className)}
    >
      <MeshGradient
        className="absolute inset-0 w-full h-full"
        style={{ width: "100%", height: "100%" }}
        colors={["#0B1622", "#17324D", "#2D5F91", "#B48652", "#D8A76B"]}
        speed={0.45}
        distortion={0.8}
        swirl={0.6}
      />
      {/* Light center reading vignette so the shader motion stays clearly visible */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_50%_50%,rgba(8,18,30,0.38)_0%,transparent_75%)]" />
    </div>
  );
}

export default ShaderBackdrop;
