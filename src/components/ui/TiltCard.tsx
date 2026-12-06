"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useIsDesktop, usePrefersReducedMotion } from "@/hooks/useMedia";
import { cn } from "@/lib/utils";

/** Subtle 3D tilt with a moving highlight. Disabled on touch + reduced motion. */
export function TiltCard({ children, className, max = 7 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 200, damping: 20 });
  const glow = useTransform([px, py], ([x, y]) => `radial-gradient(420px circle at ${(x as number) * 100}% ${(y as number) * 100}%, rgb(var(--gold) / 0.14), transparent 55%)`);
  const desktop = useIsDesktop();
  const reduce = usePrefersReducedMotion();
  const on = desktop && !reduce;

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={ref}
        className={cn("relative h-full", className)}
        style={on ? { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" } : undefined}
        onMouseMove={(e) => {
          if (!on || !ref.current) return;
          const r = ref.current.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width);
          py.set((e.clientY - r.top) / r.height);
        }}
        onMouseLeave={() => {
          px.set(0.5);
          py.set(0.5);
        }}
      >
        {on && <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background: glow }} />}
        {children}
      </motion.div>
    </div>
  );
}
