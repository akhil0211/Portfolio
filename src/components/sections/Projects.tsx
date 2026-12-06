"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { caseStudies, type CaseStudy } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { Counter } from "@/components/ui/Counter";
import { useIsDesktop, usePrefersReducedMotion } from "@/hooks/useMedia";
import { cn } from "@/lib/utils";

export function ProjectCard({ p, index }: { p: CaseStudy; index: number }) {
  return (
    <TiltCard className="h-full">
      <Link href={`/projects/${p.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden" aria-label={`Open case study: ${p.title}`}>
        <div className={cn("relative h-44 overflow-hidden bg-gradient-to-br sm:h-52", p.accent)}>
          <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
          <span aria-hidden className="absolute -bottom-6 right-4 font-display text-[9rem] font-bold leading-none text-fg/[0.07] transition-transform duration-700 group-hover:-translate-y-2">0{index + 1}</span>
          <span className="glass absolute left-5 top-5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">{p.category}</span>
          <span className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-gold text-[#080F1F] transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight size={18} /></span>
        </div>
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <p className="text-xs font-medium text-gold">{p.period} · {p.role}</p>
          <h3 className="mt-3 font-display text-xl font-semibold leading-snug sm:text-2xl">{p.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{p.tagline}</p>
          {p.metrics.length > 0 && (
            <dl className="mt-auto flex gap-6 border-t border-line/10 pt-5 mt-6">
              {p.metrics.slice(0, 2).map((m) => (
                <div key={m.label}>
                  <dd className="font-display text-2xl font-bold text-gold"><Counter value={m.value} prefix={m.prefix} suffix={m.suffix} /></dd>
                  <dt className="text-[11px] text-muted">{m.label}</dt>
                </div>
              ))}
            </dl>
          )}
          <span className="link-underline mt-5 w-fit text-sm font-semibold">View case study</span>
        </div>
      </Link>
    </TiltCard>
  );
}

/** Desktop-only: vertical scroll drives a horizontal track, pinned in place. */
function HorizontalShowcase({ items }: { items: CaseStudy[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const el = track.current!;
      const dist = () => Math.max(0, el.scrollWidth - window.innerWidth + 96);
      gsap.to(el, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          pin: true,
          scrub: 0.6,
          start: "top top",
          end: () => `+=${dist()}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    }, wrap);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [items]);

  return (
    <div ref={wrap} className="flex h-screen items-center overflow-hidden">
      <div ref={track} className="flex gap-8 pl-12 pr-12 will-change-transform">
        {items.map((p, i) => (
          <div key={p.slug} className="h-[34rem] w-[30rem] shrink-0 xl:w-[34rem]">
            <ProjectCard p={p} index={caseStudies.indexOf(p)} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Projects() {
  const categories = useMemo(() => ["All", ...Array.from(new Set(caseStudies.map((c) => c.category)))], []);
  const [filter, setFilter] = useState("All");
  const desktop = useIsDesktop();
  const reduce = usePrefersReducedMotion();
  const items = filter === "All" ? caseStudies : caseStudies.filter((c) => c.category === filter);
  const horizontal = desktop && !reduce && items.length >= 3;

  return (
    <section id="projects" className="relative pt-24 sm:pt-32">
      <div className="container-x">
        <SectionHeading eyebrow="Projects & Case Studies" title="Work you can" accent="check." subtitle="Each project links to a dedicated case study: the problem, the approach and the verified outcome." />
        <Reveal>
          <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={cn("relative rounded-full border px-4 py-2 font-display text-[13px] font-medium transition-colors", filter === c ? "border-gold/60 text-fg" : "border-line/15 text-muted hover:text-fg")}
              >
                {filter === c && <motion.span layoutId="proj-filter" className="absolute inset-0 rounded-full bg-gold/15" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {horizontal ? (
        <HorizontalShowcase key={filter} items={items} />
      ) : (
        <div className="container-x pb-24 sm:pb-32">
          <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {items.map((p) => (
                <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.4 }} className="min-h-[32rem]">
                  <ProjectCard p={p} index={caseStudies.indexOf(p)} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </section>
  );
}
