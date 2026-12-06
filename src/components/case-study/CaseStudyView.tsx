"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, Wrench } from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { Counter } from "@/components/ui/Counter";
import { Placeholder } from "@/components/ui/Placeholder";
import { PriceChart } from "./PriceChart";
import { WaccDiagram } from "./WaccDiagram";
import { cn } from "@/lib/utils";

const order: { key: keyof CaseStudy["sections"]; label: string }[] = [
  { key: "overview", label: "Project overview" },
  { key: "problem", label: "Business problem" },
  { key: "methodology", label: "Research methodology" },
  { key: "approach", label: "Strategic approach" },
  { key: "analysis", label: "Data analysis" },
  { key: "solution", label: "Proposed solution" },
  { key: "outcomes", label: "Business outcomes" },
  { key: "learnings", label: "Key learnings" },
];

export function CaseStudyView({ study: s, index, next }: { study: CaseStudy; index: number; next: CaseStudy }) {
  const [active, setActive] = useState("overview");
  const sections = order.filter((o) => s.sections[o.key] !== null || process.env.NODE_ENV !== "production");

  useEffect(() => {
    const els = sections.map((o) => document.getElementById(`sec-${o.key}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id.replace("sec-", ""))), { rootMargin: "-35% 0px -55% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.slug]);

  return (
    <article className="pt-32 sm:pt-40">
      <div className="container-x">
        <Link href="/#projects" className="link-underline inline-flex items-center gap-2 font-display text-sm font-medium text-muted transition hover:text-gold">
          <ArrowLeft size={16} /> All projects
        </Link>

        <header className="mt-10 max-w-5xl">
          <p className="eyebrow flex items-center gap-3"><span aria-hidden className="h-px w-10 bg-gold" />Case study 0{index + 1} · {s.category}</p>
          <h1 className="mt-6 text-4xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            <SplitText text={s.title} immediate stagger={0.018} delay={0.1} />
          </h1>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{s.tagline}</p>
            <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4 text-sm">
              <div><dt className="text-muted">Role</dt><dd className="font-medium">{s.role}</dd></div>
              <div><dt className="text-muted">Period</dt><dd className="font-medium">{s.period}</dd></div>
              <div><dt className="text-muted">Tools</dt><dd className="font-medium">{s.tools.join(" · ")}</dd></div>
            </dl>
          </Reveal>
        </header>

        {s.metrics.length > 0 && (
          <Reveal delay={0.1}>
            <dl className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line/10 bg-line/10 sm:grid-cols-2 lg:grid-cols-4">
              {s.metrics.map((m) => (
                <div key={m.label} className="bg-bg/80 p-7 backdrop-blur">
                  <dd className="font-display text-5xl font-bold text-gold-gradient"><Counter value={m.value} prefix={m.prefix} suffix={m.suffix} /></dd>
                  <dt className="mt-2 text-sm text-muted">{m.label}{m.note ? ` · ${m.note}` : ""}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        )}

        {/* Sticky storytelling layout */}
        <div className="mt-24 grid gap-12 lg:grid-cols-[240px_1fr] lg:gap-20">
          <aside className="hidden lg:block">
            <nav aria-label="Case study sections" className="sticky top-32">
              <ol className="space-y-1 border-l border-line/15">
                {sections.map((o, i) => (
                  <li key={o.key}>
                    <a
                      href={`#sec-${o.key}`}
                      className={cn("-ml-px flex gap-3 border-l py-2 pl-4 text-sm transition", active === o.key ? "border-gold font-medium text-fg" : "border-transparent text-muted hover:text-fg")}
                    >
                      <span className="w-5 shrink-0 font-display text-xs text-gold">0{i + 1}</span>
                      {o.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="space-y-20">
            {sections.map((o, i) => {
              const v = s.sections[o.key];
              return (
                <Reveal key={o.key}>
                  <section id={`sec-${o.key}`} className="scroll-mt-32">
                    <p className="eyebrow">0{i + 1}</p>
                    <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">{o.label}</h2>
                    <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-muted sm:text-lg">
                      {v === null ? (
                        <Placeholder label={o.label} />
                      ) : typeof v === "string" ? (
                        <p>{v}</p>
                      ) : (
                        <ul className="space-y-3">
                          {v.map((t) => (
                            <li key={t} className="flex gap-3"><span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" /><span>{t}</span></li>
                          ))}
                        </ul>
                      )}
                    </div>
                    {o.key === "analysis" && s.chart && <PriceChart chart={s.chart} />}
                    {o.key === "problem" && s.diagram === "wacc" && <WaccDiagram />}
                  </section>
                </Reveal>
              );
            })}

            {s.chart && !s.sections.analysis && <PriceChart chart={s.chart} />}

            <Reveal>
              <div className="flex flex-wrap items-center gap-2 border-t border-line/10 pt-8">
                <Wrench size={15} className="text-gold" aria-hidden />
                {s.tools.map((t) => <span key={t} className="rounded-full border border-line/15 px-3.5 py-1.5 text-xs text-muted">{t}</span>)}
              </div>
              {s.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-display text-sm font-semibold text-[#080F1F]">
                  <ExternalLink size={16} /> {l.label}
                </a>
              ))}
            </Reveal>
          </div>
        </div>

        <Link href={`/projects/${next.slug}`} className="card card-hover group mt-28 mb-24 flex items-center justify-between gap-6 p-8 sm:p-12">
          <div>
            <p className="eyebrow">Next case study</p>
            <p className="mt-3 max-w-2xl font-display text-2xl font-semibold sm:text-4xl">{next.title}</p>
          </div>
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gold text-[#080F1F] transition-transform group-hover:translate-x-2"><ArrowRight /></span>
        </Link>
      </div>
    </article>
  );
}
