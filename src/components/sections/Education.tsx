"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { coursework, education } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Placeholder } from "@/components/ui/Placeholder";

export function Education() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <section id="education" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Education" title="Where the" accent="foundations come from." subtitle="An MBA at Lovely Professional University, built on a BA and a CBSE science schooling." />

        <div ref={ref} className="relative mx-auto max-w-4xl">
          {/* rail */}
          <div aria-hidden className="absolute bottom-0 left-4 top-0 w-px bg-line/15 md:left-1/2">
            <motion.div style={{ scaleY: h }} className="h-full w-full origin-top bg-gradient-to-b from-gold to-indigo" />
          </div>

          <ol className="space-y-12 md:space-y-20">
            {education.map((e, i) => {
              const left = i % 2 === 0;
              return (
                <li key={e.degree} className="relative pl-12 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                  <span aria-hidden className={`absolute left-4 top-7 z-10 grid h-4 w-4 -translate-x-1/2 place-items-center rounded-full border-2 border-gold bg-bg md:left-1/2 ${e.current ? "shadow-[0_0_0_6px_rgb(var(--gold)/0.18)]" : ""}`}>
                    {e.current && <span className="h-1.5 w-1.5 rounded-full bg-gold motion-safe:animate-pulse" />}
                  </span>
                  <Reveal className={left ? "md:col-start-1 md:text-right" : "md:col-start-2"}>
                    <div className={`card card-hover p-6 sm:p-7 ${left ? "md:ml-auto" : ""}`}>
                      <div className={`mb-3 flex flex-wrap items-center gap-2 ${left ? "md:justify-end" : ""}`}>
                        <span className="eyebrow">{e.level}</span>
                        {e.current && <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold">In progress</span>}
                      </div>
                      <h3 className="font-display text-xl font-semibold leading-snug sm:text-2xl">{e.degree}</h3>
                      <p className="mt-1.5 text-sm text-muted">{e.institution}</p>
                      <p className="mt-1 text-sm font-medium">{e.period}</p>
                      {e.specialization && (
                        <p className="mt-3 text-sm"><span className="text-muted">Specialization · </span><span className="font-medium text-gold">{e.specialization}</span></p>
                      )}
                      {e.score && (
                        <p className={`mt-4 inline-flex items-baseline gap-2 rounded-xl bg-gold/10 px-3 py-1.5 ${left ? "md:ml-auto" : ""}`}>
                          <span className="font-display text-xl font-bold text-gold">{e.score}</span>
                          <span className="text-xs text-muted">score</span>
                        </p>
                      )}
                      {e.current && (
                        <div className="mt-3 text-left"><Placeholder label="MBA CGPA / academic performance" /></div>
                      )}
                      {e.highlights && (
                        <ul className="mt-5 space-y-2 text-left text-sm text-muted">
                          {e.highlights.map((h) => (
                            <li key={h} className="flex gap-2"><span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />{h}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>

        <Reveal className="mx-auto mt-20 max-w-4xl">
          <div className="card p-7">
            <div className="mb-4 flex items-center gap-2 font-display text-base font-semibold"><GraduationCap size={18} className="text-gold" aria-hidden /> Relevant coursework</div>
            <ul className="flex flex-wrap gap-2">
              {coursework.map((c) => (
                <li key={c} className="rounded-full border border-line/15 px-3.5 py-1.5 text-xs text-muted">{c}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
