"use client";

import { useState } from "react";
import { BadgeCheck, ExternalLink, Eye } from "lucide-react";
import { certifications, type Certification } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Modal } from "@/components/ui/Modal";
import { Counter } from "@/components/ui/Counter";
import { Placeholder } from "@/components/ui/Placeholder";

export function Certifications() {
  const [sel, setSel] = useState<Certification | null>(null);

  return (
    <section id="certifications" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Certifications" title="25 courses," accent="two programmes." subtitle="Finance, analytics and applied AI — open any course to view its certificate, or browse the full folder." />
        <div className="grid gap-6 md:grid-cols-2">
          {certifications.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.1}>
              <article className="card card-hover gradient-border flex h-full flex-col p-7 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <BadgeCheck className="text-gold" size={30} aria-hidden />
                  <p className="font-display text-5xl font-bold leading-none text-gold-gradient"><Counter value={c.courseCount} /><span className="ml-2 text-sm font-medium text-muted">courses</span></p>
                </div>
                <p className="eyebrow mt-8">{c.issuer}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{c.name}</h3>
                <dl className="mt-5 space-y-1.5 text-sm">
                  <div className="flex gap-2"><dt className="text-muted">Issued</dt><dd className="font-medium">{c.issued}</dd></div>
                  <div className="flex gap-2"><dt className="text-muted">Credential ID</dt><dd className="font-medium">{c.credentialId ?? "Available on request"}</dd></div>
                </dl>
                {!c.credentialId && <div className="mt-3"><Placeholder label={`${c.issuer} credential ID (optional)`} /></div>}
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  <button onClick={() => setSel(c)} className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 font-display text-[13px] font-semibold text-[#080F1F] transition hover:shadow-[0_8px_30px_-6px_rgb(var(--gold)/0.7)]">
                    <Eye size={15} /> Preview courses
                  </button>
                  {c.verifyUrl && (
                    <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line/20 px-5 py-2.5 font-display text-[13px] font-semibold transition hover:border-gold/60 hover:text-gold">
                      <ExternalLink size={15} /> View certificates
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal open={!!sel} onClose={() => setSel(null)} title={sel?.name ?? "Certification"}>
        {sel && (
          <div>
            <p className="eyebrow">{sel.issuer} · {sel.issued}</p>
            <h3 className="mt-2 pr-10 font-display text-2xl font-semibold">{sel.name}</h3>
            <div className="mt-6 space-y-6">
              {sel.courses.map((g) => (
                <div key={g.group}>
                  <h4 className="mb-3 font-display text-sm font-semibold text-gold">{g.group}</h4>
                  <ul className="grid gap-2 text-sm sm:grid-cols-1">
                    {g.items.map((it) => (
                      <li key={it.title}>
                        <a href={it.file} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-xl border border-line/10 px-4 py-2.5 transition hover:border-gold/60 hover:text-gold">
                          <BadgeCheck size={16} className="shrink-0 text-gold" aria-hidden />
                          <span className="flex-1">{it.title}</span>
                          <ExternalLink size={14} className="shrink-0 opacity-50 transition group-hover:opacity-100" aria-hidden />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {sel.verifyUrl && (
              <a href={sel.verifyUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 font-display text-[13px] font-semibold text-[#080F1F]">
                <ExternalLink size={15} /> Open certificate folder
              </a>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
}
