"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Character-by-character heading reveal. Words stay intact (no mid-word wrapping);
 * the full string is exposed to assistive tech via aria-label.
 */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.028,
  once = true,
  as: Tag = "span",
  immediate = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
  as?: "span" | "h1" | "h2" | "h3";
  /** animate on mount instead of on scroll-into-view (for above-the-fold) */
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  let i = 0;
  const M = motion[Tag];
  return (
    <M
      aria-label={text}
      className={cn("inline-block", className)}
      initial="hidden"
      {...(immediate ? { animate: "show" } : { whileInView: "show", viewport: { once, margin: "-10% 0px" } })}
    >
      {words.map((w, wi) => (
        <span key={wi} aria-hidden className="inline-block whitespace-nowrap overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
          {Array.from(w).map((ch) => {
            const k = i++;
            return (
              <motion.span
                key={k}
                className="inline-block will-change-transform"
                variants={{
                  hidden: reduce ? { opacity: 1 } : { y: "110%", opacity: 0 },
                  show: { y: 0, opacity: 1 },
                }}
                transition={{ duration: 0.7, delay: delay + k * stagger, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {ch}
              </motion.span>
            );
          })}
          {wi < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </M>
  );
}
