"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { BookOpen, Compass, Quote } from "lucide-react";
import { profile, stats } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { TiltCard } from "@/components/ui/TiltCard";

export function About() {
  const photoRef = useRef<HTMLDivElement>(null);
  const photoIn = useInView(photoRef, { once: true, margin: "-10% 0px" });
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="About" title="Numbers with" accent="a point of view." />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial photo */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative" ref={photoRef}>
                <motion.div
                  initial={{ clipPath: "inset(0 100% 0 0)" }}
                  animate={{ clipPath: photoIn ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
                  transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
                  className="relative aspect-[4/5] overflow-hidden rounded-[2rem]"
                >
                  <Image src={profile.photo} alt={profile.photoAlt} fill sizes="(max-width:1024px) 90vw, 40vw" className="object-cover object-[50%_20%]" />
                </motion.div>
                <div aria-hidden className="absolute -bottom-5 -right-5 -z-10 h-full w-full rounded-[2rem] border border-gold/30" />
                <div className="glass absolute -bottom-6 left-4 rounded-2xl px-5 py-3 sm:left-8">
                  <p className="eyebrow">MBA · Class of 2028</p>
                  <p className="mt-1 font-display text-sm font-semibold">Lovely Professional University</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Copy */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-serif text-2xl italic leading-snug sm:text-3xl">{profile.bio[0]}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{profile.bio[1]}</p>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <Reveal delay={0.1}>
                <div className="card h-full p-6">
                  <Compass className="mb-4 text-gold" size={22} aria-hidden />
                  <h3 className="font-display text-lg font-semibold">Career aspiration</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{profile.careerObjective}</p>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="card h-full p-6">
                  <Quote className="mb-4 text-gold" size={22} aria-hidden />
                  <h3 className="font-display text-lg font-semibold">Business philosophy</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{profile.philosophy}</p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="mt-8">
              <div className="flex items-center gap-2 text-sm font-medium"><BookOpen size={16} className="text-gold" aria-hidden /> Professional interests</div>
              <ul className="mt-3 flex flex-wrap gap-2">
                {profile.interests.map((t) => (
                  <li key={t} className="rounded-full border border-line/15 px-3.5 py-1.5 text-xs text-muted transition hover:border-gold/60 hover:text-gold">{t}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Bento: verified stats + values */}
        <div className="mt-24 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className={i === 2 ? "lg:col-span-2" : ""}>
              <TiltCard className="card card-hover p-7">
                <p className="font-display text-5xl font-bold tracking-tight text-gold-gradient sm:text-6xl">
                  <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </p>
                <p className="mt-3 font-display text-base font-semibold">{s.label}</p>
                {s.note && <p className="mt-1 text-xs text-muted">{s.note}</p>}
              </TiltCard>
            </Reveal>
          ))}
          {profile.values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="card card-hover h-full p-6">
                <p className="eyebrow">0{i + 1}</p>
                <h3 className="mt-3 font-display text-xl font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
