"use client";

import { useEffect, useRef } from "react";
import { useIsDesktop, usePrefersReducedMotion } from "@/hooks/useMedia";

/**
 * Fixed ambient layer: animated mesh gradient, drifting grid, cursor spotlight
 * and lightweight canvas particles. Particles + spotlight are desktop-only and
 * everything stops under prefers-reduced-motion.
 */
export function Background() {
  const spot = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const desktop = useIsDesktop();
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    if (!desktop || reduce) return;
    const el = spot.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      el.style.setProperty("--mx", `${e.clientX}px`);
      el.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [desktop, reduce]);

  useEffect(() => {
    const c = canvas.current;
    if (!c || !desktop || reduce) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let w = 0, h = 0, raf = 0, running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const N = 38;
    const pts = Array.from({ length: N }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.4 + 0.4,
      vx: (Math.random() - 0.5) * 0.00006, vy: -Math.random() * 0.00008 - 0.00002, a: Math.random() * 0.5 + 0.15,
    }));
    const resize = () => {
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const gold = () => getComputedStyle(document.documentElement).getPropertyValue("--gold").trim().replace(/ /g, ",");
    let col = gold();
    const themeObs = new MutationObserver(() => (col = gold()));
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const onVis = () => { running = !document.hidden; if (running) loop(); };
    document.addEventListener("visibilitychange", onVis);
    let last = performance.now();
    function loop(t = performance.now()) {
      if (!running) return;
      const dt = Math.min(t - last, 50); last = t;
      ctx!.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        if (p.x < -0.02) p.x = 1.02; if (p.x > 1.02) p.x = -0.02;
        ctx!.beginPath();
        ctx!.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${col},${p.a})`;
        ctx!.fill();
      }
      raf = requestAnimationFrame(loop);
    }
    loop();
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      themeObs.disconnect();
    };
  }, [desktop, reduce]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* mesh gradient blobs */}
      <div className="absolute -left-[10%] -top-[15%] h-[55vmax] w-[55vmax] rounded-full bg-indigo/20 blur-[120px] dark:bg-indigo/25 motion-safe:animate-[float_22s_ease-in-out_infinite]" />
      <div className="absolute -right-[15%] top-[20%] h-[45vmax] w-[45vmax] rounded-full bg-gold/15 blur-[130px] motion-safe:animate-[float_28s_ease-in-out_infinite_reverse]" />
      <div className="absolute bottom-[-20%] left-[25%] h-[50vmax] w-[50vmax] rounded-full bg-indigo/10 blur-[140px] motion-safe:animate-[float_30s_ease-in-out_infinite]" />
      <div className="bg-grid absolute inset-0" />
      <div
        ref={spot}
        className="absolute inset-0 hidden lg:block"
        style={{ background: "radial-gradient(520px circle at var(--mx, 70%) var(--my, 30%), rgb(var(--gold) / 0.07), transparent 60%)" }}
      />
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
