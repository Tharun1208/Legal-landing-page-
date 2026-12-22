"use client";

import React, { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import type { CSSProperties, RefObject } from "react";
import { cn } from "@/utils/cn";

export interface FluxPayPalette {
  night?: string;
  restColor?: string;
  litColor?: string;
  paleColor?: string;
  rippleColor?: string;
  rippleWhite?: string;
  glowCore?: string;
  glowMid?: string;
  glowWash?: string;
}

export interface FluxPayFieldOptions {
  columns?: number;
  minCell?: number;
  maxCell?: number;
  restOpacity?: number;
  restSize?: number;
  litOpacity?: number;
  paleOpacity?: number;
  reveal?: number;
  revealX?: number;
  revealY?: number;
}

export interface FluxPayRippleOptions {
  strength?: number;
  whiteShare?: number;
  every?: number;
  travel?: number;
  width?: number;
  push?: number;
}

export interface FluxPayCursorOptions {
  radius?: number;
  glow?: number;
  pulse?: number;
  grow?: number;
  follow?: number;
}

export interface FluxPayClearOptions {
  width?: number;
  height?: number;
  y?: number;
  strength?: number;
}

export interface FluxPayGlowOptions {
  strength?: number;
  width?: number;
  height?: number;
}

export interface FluxPayBackdropProps {
  areaRef?: RefObject<HTMLElement | null>;
  palette?: FluxPayPalette;
  field?: FluxPayFieldOptions;
  ripple?: FluxPayRippleOptions;
  cursor?: FluxPayCursorOptions;
  clear?: FluxPayClearOptions;
  glow?: FluxPayGlowOptions;
  className?: string;
}

const DEFAULT_PALETTE: Required<FluxPayPalette> = {
  night: "#040c27",
  restColor: "#1f4a8e",
  litColor: "#65b5ff",
  paleColor: "#d4ecff",
  rippleColor: "#4f9cf0",
  rippleWhite: "#f0f8ff",
  glowCore: "#e4f4ff",
  glowMid: "#79bdff",
  glowWash: "#2a6cd6",
};

const DEFAULT_FIELD: Required<FluxPayFieldOptions> = {
  columns: 74,
  minCell: 14,
  maxCell: 24,
  restOpacity: 0.6,
  restSize: 0.26,
  litOpacity: 1,
  paleOpacity: 0.6,
  reveal: 1.5,
  revealX: 50,
  revealY: 48,
};

const DEFAULT_RIPPLE: Required<FluxPayRippleOptions> = {
  strength: 0.85,
  whiteShare: 0.24,
  every: 3,
  travel: 6.2,
  width: 48,
  push: 3,
};

const DEFAULT_CURSOR: Required<FluxPayCursorOptions> = {
  radius: 170,
  glow: 1,
  pulse: 3.2,
  grow: 2.4,
  follow: 0.16,
};

const DEFAULT_CLEAR: Required<FluxPayClearOptions> = {
  width: 40,
  height: 36,
  y: 46,
  strength: 0.9,
};

const DEFAULT_GLOW: Required<FluxPayGlowOptions> = {
  strength: 0.8,
  width: 105,
  height: 60,
};

const withDefaults = <T extends object>(defaults: T, overrides?: Partial<T>): T => {
  const merged = { ...defaults };
  if (overrides) {
    for (const key of Object.keys(overrides) as Array<keyof T>) {
      const value = overrides[key];
      if (value !== undefined) merged[key] = value as T[keyof T];
    }
  }
  return merged;
};

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

const noise = (cell: number, ring: number) => {
  const s = Math.sin(cell * 12.9898 + ring * 78.233) * 43758.5453;
  return s - Math.floor(s);
};

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

const subscribeReduced = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

const usePrefersReducedMotion = () =>
  useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false
  );

type Rgba = [number, number, number, number];

interface FieldColors {
  rest: Rgba;
  lit: Rgba;
  pale: Rgba;
  crest: Rgba;
  white: Rgba;
}

const MID = 0.5;
const ZONES = 6;
const STEPS = 32;
const FILLS = ZONES * 2 * STEPS;
const HIDDEN = 0xffff;
const REVEAL_BAND = 70;

const mix = (from: Rgba, to: Rgba, t: number): Rgba => [
  from[0] + (to[0] - from[0]) * t,
  from[1] + (to[1] - from[1]) * t,
  from[2] + (to[2] - from[2]) * t,
  from[3] + (to[3] - from[3]) * t,
];

const toCss = ([r, g, b, a]: Rgba) =>
  `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${a.toFixed(3)})`;

const resolveColor = (host: HTMLElement, value: string, opacity: number, fallback: Rgba): Rgba => {
  const probe = document.createElement("span");
  probe.style.color = value;
  host.appendChild(probe);
  const computed = getComputedStyle(probe).color;
  host.removeChild(probe);

  const scratch = document.createElement("canvas");
  scratch.width = 1;
  scratch.height = 1;
  const context = scratch.getContext("2d", { willReadFrequently: true });
  if (!context) return fallback;

  context.clearRect(0, 0, 1, 1);
  context.fillStyle = computed;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
  return a === 0 ? fallback : [r, g, b, opacity];
};

const stopsFor = (colors: FieldColors, glow: number) => ({
  rest: mix(colors.rest, colors.pale, glow),
  lit: mix(colors.lit, colors.white, glow * 0.8),
  crest: mix(colors.crest, colors.white, glow * 0.7),
});

const blueAt = (colors: FieldColors, level: number, glow: number) => {
  const { rest, lit, crest } = stopsFor(colors, glow);
  return toCss(level > MID ? mix(lit, crest, (level - MID) / (1 - MID)) : mix(rest, lit, level / MID));
};

const whiteAt = (colors: FieldColors, level: number, glow: number) => {
  const { rest, crest } = stopsFor(colors, glow);
  return toCss(
    level > 0.3
      ? mix(crest, colors.white, Math.min(1, (level - 0.3) / 0.4))
      : mix(rest, crest, level / 0.3)
  );
};

const glowAt = (glow: Required<FluxPayGlowOptions>, x: number, y: number, width: number, height: number) => {
  const dx = (x - width / 2) / ((width * glow.width) / 100);
  const dy = (height - y) / ((height * glow.height) / 100);
  return (1 - smoothstep(0, 0.8, Math.hypot(dx, dy))) * glow.strength;
};

export function FluxPayBackdrop({
  areaRef,
  palette,
  field,
  ripple,
  cursor,
  clear,
  glow,
  className,
}: FluxPayBackdropProps) {
  const selfRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = usePrefersReducedMotion();

  const mergedPalette = withDefaults(DEFAULT_PALETTE, palette);
  const mergedField = withDefaults(DEFAULT_FIELD, field);
  const mergedRipple = withDefaults(DEFAULT_RIPPLE, ripple);
  const mergedCursor = withDefaults(DEFAULT_CURSOR, cursor);
  const mergedClear = withDefaults(DEFAULT_CLEAR, clear);
  const mergedGlow = withDefaults(DEFAULT_GLOW, glow);

  const configKey = JSON.stringify({
    palette: mergedPalette,
    field: mergedField,
    ripple: mergedRipple,
    cursor: mergedCursor,
    glow: mergedGlow,
  });

  const config = useMemo(
    () =>
      JSON.parse(configKey) as {
        palette: Required<FluxPayPalette>;
        field: Required<FluxPayFieldOptions>;
        ripple: Required<FluxPayRippleOptions>;
        cursor: Required<FluxPayCursorOptions>;
        glow: Required<FluxPayGlowOptions>;
      },
    [configKey]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const area = areaRef?.current ?? selfRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !area || !ctx) return;

    const { palette: p, field: fld, ripple: rpl, cursor: cur, glow: glw } = config;

    const colors: FieldColors = {
      rest: resolveColor(area, p.restColor, fld.restOpacity, [31, 74, 142, fld.restOpacity]),
      lit: resolveColor(area, p.litColor, fld.litOpacity, [101, 181, 255, fld.litOpacity]),
      pale: resolveColor(area, p.paleColor, fld.paleOpacity, [212, 236, 255, fld.paleOpacity]),
      crest: resolveColor(area, p.rippleColor, 1, [79, 156, 240, 1]),
      white: resolveColor(area, p.rippleWhite, 0.95, [240, 248, 255, 0.95]),
    };

    const fills = Array.from({ length: ZONES * 2 }, (_, slot) => {
      const glowLevel = Math.floor(slot / 2) / (ZONES - 1);
      const ramp = slot % 2 ? whiteAt : blueAt;
      return Array.from({ length: STEPS }, (__, step) => ramp(colors, step / (STEPS - 1), glowLevel));
    }).flat();

    const counts = new Uint32Array(FILLS);
    const starts = new Uint32Array(FILLS);
    const rings: Array<{ born: number; id: number }> = [];
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, strength: 0, target: 0 };

    let width = 0;
    let height = 0;
    let count = 0;
    let reach = 1;
    let size = 0;
    let cellX = new Float32Array(0);
    let cellY = new Float32Array(0);
    let fromOrigin = new Float32Array(0);
    let dirX = new Float32Array(0);
    let dirY = new Float32Array(0);
    let zone = new Uint8Array(0);
    let pulsePhase = new Float32Array(0);
    let drawX = new Float32Array(0);
    let drawY = new Float32Array(0);
    let scale = new Float32Array(0);
    let fill = new Uint16Array(0);
    let order = new Uint32Array(0);
    let started = -1;
    let lastRing = -Infinity;
    let ringCount = 0;
    let raf = 0;
    let onScreen = true;

    const layout = () => {
      width = area.clientWidth;
      height = area.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cell = clamp(width / fld.columns, fld.minCell, fld.maxCell);
      const cols = Math.ceil(width / cell) + 1;
      const rows = Math.ceil(height / cell) + 1;
      const offsetX = (width - (cols - 1) * cell) / 2;
      const offsetY = (height - (rows - 1) * cell) / 2;
      const originX = (width * fld.revealX) / 100;
      const originY = (height * fld.revealY) / 100;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      reach = Math.hypot(Math.max(originX, width - originX), Math.max(originY, height - originY));
      size = cell * fld.restSize;
      count = cols * rows;

      cellX = new Float32Array(count);
      cellY = new Float32Array(count);
      fromOrigin = new Float32Array(count);
      dirX = new Float32Array(count);
      dirY = new Float32Array(count);
      zone = new Uint8Array(count);
      pulsePhase = new Float32Array(count);
      drawX = new Float32Array(count);
      drawY = new Float32Array(count);
      scale = new Float32Array(count);
      fill = new Uint16Array(count);
      order = new Uint32Array(count);

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const i = row * cols + col;
          const x = offsetX + col * cell;
          const y = offsetY + row * cell;
          const distance = Math.hypot(x - originX, y - originY);

          cellX[i] = x;
          cellY[i] = y;
          fromOrigin[i] = distance;
          dirX[i] = distance > 0 ? (x - originX) / distance : 0;
          dirY[i] = distance > 0 ? (y - originY) / distance : 0;
          zone[i] = Math.round(clamp(glowAt(glw, x, y, width, height), 0, 1) * (ZONES - 1));
          pulsePhase[i] = noise(i, 0) * Math.PI * 2;
        }
      }
    };

    const frame = (now: number) => {
      if (started < 0) started = now;

      const animating = !reduce;
      const progress = animating ? clamp((now - started) / (fld.reveal * 1000), 0, 1) : 1;
      const revealing = progress < 1;
      const front = revealing ? easeOutCubic(progress) * (reach + REVEAL_BAND * 3) : Infinity;
      const speed = reach / (rpl.travel * 1000);

      if (animating && rpl.every > 0 && now - lastRing >= rpl.every * 1000) {
        rings.push({ born: now, id: ringCount++ });
        lastRing = now;
      }

      while (rings.length && (now - rings[0].born) * speed > reach + rpl.width * 3) rings.shift();

      pointer.x += (pointer.targetX - pointer.x) * cur.follow;
      pointer.y += (pointer.targetY - pointer.y) * cur.follow;
      pointer.strength += (pointer.target - pointer.strength) * 0.08;

      const lit = pointer.strength > 0.01;
      const pulseTime = (now / (cur.pulse * 1000)) * Math.PI * 2;

      counts.fill(0);

      for (let i = 0; i < count; i++) {
        const distance = fromOrigin[i];
        if (distance > front) {
          fill[i] = HIDDEN;
          continue;
        }

        const x = cellX[i];
        const y = cellY[i];
        let level = 0;
        let shift = 0;
        let strongest = 0;
        let strongestId = -1;
        let grow = 1;

        if (revealing) {
          const offset = (distance - front) / REVEAL_BAND;
          level += Math.exp(-offset * offset) * MID * (1 - progress);
        }

        for (const ring of rings) {
          const radius = (now - ring.born) * speed;
          const offset = (distance - radius) / rpl.width;
          if (offset > 3 || offset < -3) continue;

          const band = Math.exp(-offset * offset) * Math.max(0, 1 - (radius / reach) ** 2);
          level += rpl.strength * band;
          shift += rpl.push * band;

          if (band > strongest) {
            strongest = band;
            strongestId = ring.id;
          }
        }

        if (lit) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const near = Math.hypot(dx, dy);

          if (near < cur.radius) {
            const falloff = (1 - near / cur.radius) ** 2 * pointer.strength;
            const pulse = 0.2 + 0.8 * (0.5 + 0.5 * Math.sin(pulseTime + pulsePhase[i]));
            level += cur.glow * MID * falloff * pulse;
            grow += (cur.grow - 1) * falloff;
          }
        }

        const spark = strongestId >= 0 && noise(i, strongestId) < rpl.whiteShare;
        const index = (zone[i] * 2 + (spark ? 1 : 0)) * STEPS + Math.round(clamp(level, 0, 1) * (STEPS - 1));

        fill[i] = index;
        counts[index]++;
        drawX[i] = x + dirX[i] * shift;
        drawY[i] = y + dirY[i] * shift;
        scale[i] = grow;
      }

      let total = 0;
      for (let f = 0; f < FILLS; f++) {
        starts[f] = total;
        total += counts[f];
      }
      for (let i = 0; i < count; i++) {
        if (fill[i] !== HIDDEN) order[starts[fill[i]]++] = i;
      }

      ctx.clearRect(0, 0, width, height);

      let k = 0;
      for (let f = 0; f < FILLS; f++) {
        const n = counts[f];
        if (!n) continue;
        ctx.beginPath();
        for (const end = k + n; k < end; k++) {
          const i = order[k];
          const side = size * scale[i];
          ctx.rect(drawX[i] - side / 2, drawY[i] - side / 2, side, side);
        }
        ctx.fillStyle = fills[f];
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      frame(now);
      raf = requestAnimationFrame(loop);
    };

    const play = () => {
      if (reduce || raf || !onScreen || document.hidden) return;
      raf = requestAnimationFrame(loop);
    };

    const pause = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const relayout = () => {
      layout();
      if (reduce) frame(performance.now());
    };

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !fine.matches) return;
      const rect = canvas.getBoundingClientRect();
      pointer.targetX = event.clientX - rect.left;
      pointer.targetY = event.clientY - rect.top;
      if (pointer.strength < 0.01) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
      }
      pointer.target = 1;
    };

    const handlePointerLeave = () => {
      pointer.target = 0;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) pause();
      else play();
    };

    const resizeObserver = new ResizeObserver(relayout);
    const viewObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) play();
      else pause();
    });

    relayout();
    resizeObserver.observe(area);
    viewObserver.observe(canvas);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (!reduce) {
      area.addEventListener("pointermove", handlePointerMove, { passive: true });
      area.addEventListener("pointerleave", handlePointerLeave);
      window.addEventListener("blur", handlePointerLeave);
      play();
    }

    return () => {
      pause();
      resizeObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      area.removeEventListener("pointermove", handlePointerMove);
      area.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
    };
  }, [areaRef, config, reduce]);

  const glowStyle: CSSProperties = {
    background: `radial-gradient(${mergedGlow.width}% ${mergedGlow.height}% at 50% 100%, ${mergedPalette.glowCore} 0%, ${mergedPalette.glowMid} 32%, color-mix(in srgb, ${mergedPalette.glowWash} 55%, transparent) 62%, transparent 100%)`,
    opacity: mergedGlow.strength,
  };

  const clearKeep = 1 - mergedClear.strength;
  const maskValue = `radial-gradient(${mergedClear.width}% ${mergedClear.height}% at 50% ${mergedClear.y}%, rgb(0 0 0 / ${clearKeep}) 35%, #000 100%)`;

  return (
    <div
      ref={selfRef}
      aria-hidden="true"
      className={cn("absolute inset-0 z-0 overflow-hidden pointer-events-none select-none", className)}
      style={{ backgroundColor: mergedPalette.night }}
    >
      <div className="absolute inset-0 pointer-events-none" style={glowStyle} />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          WebkitMaskImage: maskValue,
          maskImage: maskValue,
        }}
      />
    </div>
  );
}

export default FluxPayBackdrop;
