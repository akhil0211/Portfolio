"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** "AY" monogram. With `animate` the strokes draw themselves in. */
export function Monogram({ size = 40, animate = false, className }: { size?: number; animate?: boolean; className?: string }) {
  const draw = (delay: number) =>
    animate
      ? { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 1.1, delay, ease: "easeInOut" as const } }
      : {};
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" role="img" aria-label="Akhil Yuvraj monogram" className={cn(className)}>
      <rect x="1.5" y="1.5" width="61" height="61" rx="18" stroke="rgb(var(--gold))" strokeWidth="1.5" opacity=".55" />
      <motion.path d="M13 48 L24 16 L35 48 M17.5 37 H30.5" stroke="rgb(var(--fg))" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" {...draw(0.1)} />
      <motion.path d="M36 16 L45 30 L54 16 M45 30 V48" stroke="rgb(var(--gold))" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" {...draw(0.5)} />
    </svg>
  );
}
