"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Linkedin, Sparkles, Target } from "lucide-react";
import { contact, profile, socials } from "@/data/portfolio";
import { Button } from "@/components/ui/Button";
import { SplitText } from "@/components/ui/SplitText";

const ease = [0.2, 0.8, 0.2, 1] as const;

function RotatingTitle() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % profile.titles.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative h-8 overflow-hidden sm:h-9" aria-live="off">
      <AnimatePresence mode="wait">
        <motion.p
          key={i}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease }}
          className="absolute inset-0 font-serif text-xl italic text-gold sm:text-2xl"
        >
          {profile.titles[i]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yPortrait = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const yShapes = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const d = 1.75; // wait for the preloader

  const [first, ...rest] = profile.fullName.split(" ");

  return (
    <section id="home" ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pt-32">
      {/* floating geometric shapes */}
      <motion.div aria-hidden style={{ y: yShapes }} className="pointer-events-none absolute inset-0">
        <div className="absolute left-[6%] top-[22%] h-16 w-16 rotate-12 rounded-2xl border border-gold/30 motion-safe:animate-float" />
        <div className="absolute right-[8%] top-[16%] h-10 w-10 rounded-full border border-indigo/50 motion-safe:animate-[float_12s_ease-in-out_infinite]" />
        <div className="absolute bottom-[14%] left-[42%] h-24 w-24 rounded-full bg-gradient-to-br from-indigo/20 to-transparent blur-sm motion-safe:animate-[float_14s_ease-in-out_infinite_reverse]" />
        <svg className="absolute bottom-[20%] right-[4%] hidden text-gold/40 motion-safe:animate-[float_16s_ease-in-out_infinite] md:block" width="70" height="70" viewBox="0 0 70 70" fill="none">
          <path d="M35 4 66 60H4L35 4Z" stroke="currentColor" strokeWidth="1" />
        </svg>
      </motion.div>

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-8">
        <motion.div style={{ y: yText, opacity: fade }} className="order-2 lg:order-1">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: d, duration: 0.8, ease }}
            className="eyebrow mb-6 flex items-center gap-3"
          >
            <span aria-hidden className="h-px w-10 bg-gold" />
            Hello, I&apos;m
          </motion.p>

          <h1 className="font-display text-[clamp(3.2rem,10.5vw,8.2rem)] font-bold leading-[0.9] tracking-tighter">
            <span className="block"><SplitText text={first} immediate delay={d + 0.1} stagger={0.045} /></span>
            <span className="block text-gold"><SplitText text={rest.join(" ")} immediate delay={d + 0.35} stagger={0.045} /></span>
          </h1>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: d + 0.9, duration: 0.8, ease }} className="mt-8 space-y-4">
            <p className="font-display text-sm font-medium uppercase tracking-[0.18em] text-muted">
              {profile.mbaProgram} · <span className="text-fg">{profile.specialization}</span>
            </p>
            <RotatingTitle />
            <p className="max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{profile.headline}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: d + 1.1, duration: 0.8, ease }} className="mt-6 flex max-w-xl gap-3 rounded-2xl border border-line/10 bg-surface/30 p-4 text-sm text-muted backdrop-blur">
            <Target size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden />
            <p>
              <span className="font-medium text-fg">Career objective — </span>
              {profile.careerObjective}
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: d + 1.25, duration: 0.8, ease }} className="mt-9 flex flex-wrap items-center gap-4">
            <Button href={contact.resume} download ariaLabel="Download resume (PDF)">
              Download Resume
            </Button>
            <Button href="#projects" variant="ghost">
              Explore My Work <ArrowDownRight size={16} />
            </Button>
            <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-2 py-2 font-display text-sm font-medium text-muted transition hover:text-gold">
              <Linkedin size={17} /> LinkedIn
            </a>
          </motion.div>
        </motion.div>

        {/* Portrait */}
        <motion.div style={{ y: yPortrait }} className="order-1 mx-auto w-full max-w-[19rem] sm:max-w-sm lg:order-2 lg:max-w-md">
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.08 }}
            animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }}
            transition={{ delay: d, duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
            className="gradient-border relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_40px_100px_-30px_rgb(0_0_0/0.7)]"
          >
            <Image src={profile.photo} alt={profile.photoAlt} fill priority sizes="(max-width: 1024px) 80vw, 460px" className="object-cover object-[50%_18%]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#080F1F]/60 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: d + 1.2, duration: 0.7, ease }}
            className="glass relative z-10 -mt-8 ml-auto mr-2 flex w-fit items-center gap-3 rounded-2xl px-4 py-3 sm:-ml-6 sm:mr-auto"
          >
            <Sparkles size={18} className="text-gold" aria-hidden />
            <div>
              <p className="font-display text-sm font-semibold leading-tight">Published researcher</p>
              <p className="text-xs text-muted">Cost of capital · IJSREM 2026</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: d + 1.6 }}
        style={{ opacity: fade }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] font-medium uppercase tracking-[0.3em] text-muted sm:flex"
      >
        Scroll
        <span className="relative block h-12 w-px overflow-hidden bg-line/15">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-gold motion-safe:animate-scroll" />
        </span>
      </motion.a>
    </section>
  );
}
