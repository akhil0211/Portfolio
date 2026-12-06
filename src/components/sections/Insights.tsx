"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { articles } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Insights() {
  const cats = useMemo(() => ["All", ...Array.from(new Set(articles.map((a) => a.category)))], []);
  const [f, setF] = useState("All");
  if (articles.length === 0) return null;
  const list = f === "All" ? articles : articles.filter((a) => a.category === f);
  const featured = list.find((a) => a.featured) ?? list[0];
  const rest = list.filter((a) => a !== featured);

  return (
    <section id="insights" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Research & Insights" title="Ideas, in" accent="writing." subtitle="Published research and, as it grows, articles on finance, marketing and strategy." />
        {cats.length > 2 && (
          <div role="group" aria-label="Filter articles" className="mb-10 flex flex-wrap gap-2">
            {cats.map((c) => (
              <button key={c} onClick={() => setF(c)} aria-pressed={f === c} className={cn("rounded-full border px-4 py-2 font-display text-[13px] font-medium transition", f === c ? "border-gold/60 bg-gold/15" : "border-line/15 text-muted hover:text-fg")}>{c}</button>
            ))}
          </div>
        )}
        <AnimatePresence mode="wait">
          <motion.div key={f} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="grid gap-6 lg:grid-cols-3">
            {featured && (
              <Reveal className={rest.length ? "lg:col-span-2" : "lg:col-span-3"}>
                <a href={featured.href} target="_blank" rel="noopener noreferrer" className="card card-hover group relative block h-full overflow-hidden p-8 sm:p-12">
                  <div aria-hidden className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl transition group-hover:bg-gold/20" />
                  <div className="relative">
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="rounded-full bg-gold px-3 py-1 font-semibold text-[#080F1F]">Featured</span>
                      <span className="eyebrow">{featured.category} · {featured.kind}</span>
                      <span className="inline-flex items-center gap-1 text-muted"><Clock size={13} /> {featured.readingTime}</span>
                    </div>
                    <h3 className="mt-6 max-w-3xl font-display text-2xl font-semibold leading-tight sm:text-4xl">{featured.title}</h3>
                    <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">{featured.excerpt}</p>
                    <p className="mt-8 inline-flex items-center gap-2 font-display text-sm font-semibold text-gold">
                      Read the paper <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </p>
                  </div>
                </a>
              </Reveal>
            )}
            {rest.map((a) => (
              <Reveal key={a.title}>
                <a href={a.href} className="card card-hover block h-full p-6">
                  <p className="eyebrow">{a.category}</p>
                  <h3 className="mt-3 font-display text-lg font-semibold">{a.title}</h3>
                  <p className="mt-2 text-sm text-muted">{a.excerpt}</p>
                  <p className="mt-4 flex items-center gap-1 text-xs text-muted"><Clock size={12} /> {a.readingTime} · {a.date}</p>
                </a>
              </Reveal>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
