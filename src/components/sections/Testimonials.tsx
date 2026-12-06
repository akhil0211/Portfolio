"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Renders nothing until genuine recommendations are added to `testimonials`
 * in src/data/portfolio.ts — no fictional quotes are ever generated.
 */
export function Testimonials() {
  const [i, setI] = useState(0);
  const n = testimonials.length;
  useEffect(() => {
    if (n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 7000);
    return () => clearInterval(t);
  }, [n]);
  if (n === 0) return null;
  const t = testimonials[i];

  return (
    <section id="testimonials" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Recommendations" title="In their" accent="words." align="center" />
        <div className="card relative mx-auto max-w-3xl p-8 text-center sm:p-14" aria-roledescription="carousel" aria-label="Testimonials">
          <Quote className="mx-auto mb-6 text-gold" size={34} aria-hidden />
          <AnimatePresence mode="wait">
            <motion.figure key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.45 }} aria-live="polite">
              <blockquote className="font-serif text-xl italic leading-relaxed sm:text-2xl">“{t.quote}”</blockquote>
              <figcaption className="mt-8">
                <p className="font-display font-semibold">{t.name}</p>
                <p className="text-sm text-muted">{t.role} · {t.relation}</p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          {n > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button aria-label="Previous testimonial" onClick={() => setI((i - 1 + n) % n)} className="rounded-full border border-line/15 p-2 transition hover:border-gold/60 hover:text-gold"><ChevronLeft size={18} /></button>
              <div className="flex gap-2">
                {testimonials.map((_, k) => (
                  <button key={k} aria-label={`Show testimonial ${k + 1}`} onClick={() => setI(k)} className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-gold" : "w-3 bg-line/20"}`} />
                ))}
              </div>
              <button aria-label="Next testimonial" onClick={() => setI((i + 1) % n)} className="rounded-full border border-line/15 p-2 transition hover:border-gold/60 hover:text-gold"><ChevronRight size={18} /></button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
