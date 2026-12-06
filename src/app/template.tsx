"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

let firstLoad = true;

/**
 * Re-mounts on every navigation: a gold-edged curtain wipes away and the page
 * fades up. Skipped on the very first load (the preloader handles that).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const animate = !firstLoad;
  useEffect(() => {
    firstLoad = false;
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      {animate && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[95] bg-surface"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          animate={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gold" />
        </motion.div>
      )}
      <motion.div initial={animate ? { opacity: 0, y: 24 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: animate ? 0.25 : 0, ease: [0.2, 0.8, 0.2, 1] }}>
        {children}
      </motion.div>
    </>
  );
}
