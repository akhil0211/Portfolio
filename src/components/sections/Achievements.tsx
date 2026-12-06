"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, BookCheck, FlaskConical, Plus, Rocket, School, type LucideIcon } from "lucide-react";
import { achievements, type Achievement } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

const icon: Record<Achievement["category"], LucideIcon> = {
  Research: FlaskConical,
  Entrepreneurship: Rocket,
  Learning: BookCheck,
  Academic: School,
};

function AchievementCard({ a }: { a: Achievement }) {
  const [open, setOpen] = useState(false);
  const Icon = icon[a.category] ?? Award;
  return (
    <TiltCard className="card card-hover">
      <div className="flex h-full flex-col p-6 sm:p-7">
        <div className="flex items-center justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gold/15 text-gold"><Icon size={20} /></span>
          <span className="text-xs text-muted">{a.date}</span>
        </div>
        <p className="eyebrow mt-6">{a.category}</p>
        <h3 className="mt-2 font-display text-xl font-semibold leading-snug">{a.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{a.summary}</p>
        <AnimatePresence initial={false}>
          {open && (
            <motion.p
              id={`ach-${a.title}`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden pt-4 text-sm leading-relaxed"
            >
              {a.detail}
            </motion.p>
          )}
        </AnimatePresence>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={`ach-${a.title}`}
          className="mt-auto flex items-center gap-2 pt-5 font-display text-[13px] font-semibold text-gold"
        >
          <Plus size={15} className={cn("transition-transform duration-300", open && "rotate-45")} />
          {open ? "Less" : "Details"}
        </button>
      </div>
    </TiltCard>
  );
}

export function Achievements() {
  const cats = useMemo(() => ["All", ...Array.from(new Set(achievements.map((a) => a.category)))], []);
  const [f, setF] = useState("All");
  const list = f === "All" ? achievements : achievements.filter((a) => a.category === f);

  return (
    <section id="achievements" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Achievements" title="Milestones," accent="verified." subtitle="Published research, a shortlisted venture and a steady habit of learning in public." />
        {cats.length > 2 && (
          <Reveal>
            <div role="group" aria-label="Filter achievements" className="mb-10 flex flex-wrap gap-2">
              {cats.map((c) => (
                <button key={c} onClick={() => setF(c)} aria-pressed={f === c} className={cn("rounded-full border px-4 py-2 font-display text-[13px] font-medium transition", f === c ? "border-gold/60 bg-gold/15 text-fg" : "border-line/15 text-muted hover:text-fg")}>{c}</button>
              ))}
            </div>
          </Reveal>
        )}
        <motion.div layout className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((a, i) => (
              <motion.div key={a.title} layout initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5, delay: i * 0.06 }}>
                <AchievementCard a={a} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
