"use client";
import { useEffect, useState } from "react";

export function useMedia(query: string, initial = false) {
  const [match, setMatch] = useState(initial);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setMatch(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [query]);
  return match;
}

/** Desktop-class device: wide viewport + real hover pointer. */
export const useIsDesktop = () => useMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
export const usePrefersReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)");
