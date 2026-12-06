"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, Bot, Megaphone, TrendingUp, Users, type LucideIcon } from "lucide-react";
import { skillCategories, type SkillCategory } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const icons: Record<SkillCategory["icon"], LucideIcon> = {
  finance: TrendingUp,
  analytics: BarChart3,
  marketing: Megaphone,
  ai: Bot,
  people: Users,
};

export function Skills() {
  const [active, setActive] = useState(skillCategories[0].id);
  const current = skillCategories.find((c) => c.id === active)!;
  const CurrentIcon = icons[current.icon];

  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Skills"
          title="Toolkit,"
          accent="honestly described."
          subtitle="Grouped by the kind of problem they solve. No arbitrary percentage bars — see Projects and Certifications for the evidence."
        />

        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <Reveal>
            <div role="tablist" aria-label="Skill categories" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {skillCategories.map((c) => {
                const Icon = icons[c.icon];
                const on = c.id === active;
                return (
                  <button
                    key={c.id}
                    role="tab"
                    id={`tab-${c.id}`}
                    aria-selected={on}
                    aria-controls={`panel-${c.id}`}
                    onClick={() => setActive(c.id)}
                    className={cn(
                      "group relative flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3.5 text-left font-display text-sm font-semibold transition-colors lg:w-full",
                      on ? "border-gold/50 text-fg" : "border-line/10 text-muted hover:border-line/30 hover:text-fg",
                    )}
                  >
                    {on && <motion.span layoutId="skill-bg" className="absolute inset-0 rounded-2xl bg-gold/10" transition={{ type: "spring", stiffness: 350, damping: 32 }} />}
                    <span className={cn("relative grid h-9 w-9 place-items-center rounded-xl transition", on ? "bg-gold text-[#080F1F]" : "bg-line/5 text-gold")}>
                      <Icon size={17} className="transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
                    </span>
                    <span className="relative whitespace-nowrap">{c.title}</span>
                    <span className="relative ml-auto hidden text-xs text-muted lg:block">{c.skills.length}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="card min-h-[22rem] p-6 sm:p-9" role="tabpanel" id={`panel-${current.id}`} aria-labelledby={`tab-${current.id}`}>
            <AnimatePresence mode="wait">
              <motion.div key={current.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold/15 text-gold"><CurrentIcon size={22} /></span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{current.title}</h3>
                    <p className="mt-1 text-sm text-muted">{current.blurb}</p>
                  </div>
                </div>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {current.skills.map((s, i) => (
                    <motion.li
                      key={s.name}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 * i, duration: 0.4 }}
                      whileHover={{ y: -3 }}
                      className="group rounded-2xl border border-line/10 bg-surface/30 p-4 transition-colors hover:border-gold/50"
                    >
                      <p className="font-display text-[15px] font-semibold transition-colors group-hover:text-gold">{s.name}</p>
                      {s.detail && <p className="mt-1 text-xs text-muted">{s.detail}</p>}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
