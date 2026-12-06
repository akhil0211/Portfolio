"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Monogram } from "@/components/ui/Monogram";
import { getLenis } from "@/lib/lenis";
import { profile } from "@/data/portfolio";

/** ~1.8s premium intro: monogram draw, progress count, text reveal, curtain lift. Shown once per tab session. */
export function Preloader() {
  const [show, setShow] = useState(true);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("preloaded") === "1";
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setShow(false);
      return;
    }
    document.documentElement.classList.add("is-loading");
    getLenis()?.stop();
    const start = performance.now();
    const D = 1700;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / D);
      setPct(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setShow(false), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (show) return;
    document.documentElement.classList.remove("is-loading");
    getLenis()?.start();
    try {
      sessionStorage.setItem("preloaded", "1");
    } catch {}
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="pre"
          role="status"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080F1F] text-[#F8FAFC]"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="text-[#D4AF37]"><Monogram size={92} animate /></div>
          <div className="mt-8 overflow-hidden">
            <motion.p
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.5, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              className="font-display text-sm uppercase tracking-[0.4em] text-[#94A3B8]"
            >
              {profile.fullName}
            </motion.p>
          </div>
          <div className="mt-2 overflow-hidden">
            <motion.p
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.7, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              className="font-serif text-lg italic text-[#D4AF37]"
            >
              Finance &amp; Marketing
            </motion.p>
          </div>
          <div className="mt-12 w-56">
            <div className="h-px w-full bg-white/10">
              <div className="h-px bg-[#D4AF37]" style={{ width: `${pct}%` }} />
            </div>
            <p className="mt-3 text-right font-display text-xs tabular-nums text-[#94A3B8]">{pct}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
