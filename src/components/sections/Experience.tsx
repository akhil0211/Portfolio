"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Wrench } from "lucide-react";
import { experience, type ExperienceItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";

function Card({ item, defaultOpen }: { item: ExperienceItem; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  const id = item.company.replace(/\W/g, "");
  return (
    <article className="card card-hover group overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={`exp-${id}`}
        className="flex w-full flex-col gap-5 p-6 text-left sm:flex-row sm:items-start sm:p-8"
      >
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-gold/40 bg-gradient-to-br from-gold/20 to-indigo/10 font-display text-lg font-bold tracking-tight text-gold transition group-hover:scale-105" aria-hidden>
          {item.mark}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-2xl font-semibold">{item.company}</h3>
            <span className="font-display text-sm font-medium text-gold">{item.duration}</span>
          </div>
          <p className="mt-1 font-medium">{item.role}</p>
          <p className="text-sm text-muted">{item.type}</p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{item.summary}</p>
          {item.metrics && (
            <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-3">
              {item.metrics.map((m) => (
                <div key={m.label}>
                  <dd className="font-display text-3xl font-bold text-gold"><Counter value={m.value} prefix={m.prefix} /></dd>
                  <dt className="text-xs text-muted">{m.label}</dt>
                </div>
              ))}
            </dl>
          )}
        </div>
        <ChevronDown aria-hidden className={`mt-1 hidden shrink-0 text-muted transition-transform duration-500 sm:block ${open ? "rotate-180 text-gold" : ""}`} />
        <span className="text-xs font-medium text-gold sm:hidden">{open ? "Hide details" : "Show details"}</span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`exp-${id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-8 border-t border-line/10 p-6 sm:grid-cols-2 sm:p-8">
              <div>
                <h4 className="eyebrow mb-4">Responsibilities</h4>
                <ul className="space-y-2.5 text-sm text-muted">
                  {item.responsibilities.map((r) => (
                    <li key={r} className="flex gap-2.5"><span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />{r}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="eyebrow mb-4">Key achievements</h4>
                <ul className="space-y-2.5 text-sm text-muted">
                  {item.achievements.map((r) => (
                    <li key={r} className="flex gap-2.5"><span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-indigo" />{r}</li>
                  ))}
                </ul>
              </div>
              {item.impact && (
                <div className="rounded-2xl border border-gold/30 bg-gold/5 p-4 sm:col-span-2">
                  <h4 className="eyebrow mb-1">Business impact (verified)</h4>
                  <p className="text-sm">{item.impact}</p>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
                <Wrench size={14} className="text-gold" aria-hidden />
                {item.tools.map((t) => (
                  <span key={t} className="rounded-full border border-line/15 px-3 py-1 text-xs text-muted">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Experience"
          title="Hands-on, from"
          accent="day one."
          subtitle="A student venture taken to market and a plant visit documented in a team report. Only verified figures are shown."
        />
        <div className="mx-auto grid max-w-5xl gap-6">
          {experience.map((e, i) => (
            <Reveal key={e.company} delay={i * 0.1}>
              <Card item={e} defaultOpen={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
