"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { contact, navItems, profile } from "@/data/portfolio";
import { Monogram } from "@/components/ui/Monogram";
import { ThemeToggle } from "./ThemeToggle";
import { scrollToHash, getLenis } from "@/lib/lenis";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // active section tracking
  useEffect(() => {
    if (!onHome) return;
    const ids = Array.from(new Set(navItems.flatMap((n) => n.ids)));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome, pathname]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) getLenis()?.stop();
    else getLenis()?.start();
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    if (onHome) {
      // wait a tick so the menu overflow lock is released first
      setTimeout(() => {
        scrollToHash(href);
        history.replaceState(null, "", href === "#home" ? "/" : href);
      }, 30);
    }
  };
  const hrefFor = (h: string) => (onHome ? h : `/${h}`);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="fixed inset-x-0 top-3 z-[80] flex justify-center px-3 sm:top-5"
      >
        <nav
          aria-label="Primary"
          className={cn(
            "glass flex w-full max-w-6xl items-center justify-between gap-3 rounded-full py-2 pl-3 pr-2 transition-all duration-500 sm:pl-4",
            scrolled && "shadow-[0_20px_50px_-20px_rgb(0_0_0/0.5)]",
          )}
        >
          <Link href="/" onClick={() => onHome && go("#home")} aria-label="Akhil Yuvraj — home" className="flex items-center gap-3">
            <Monogram size={36} />
            <span className="hidden font-display text-sm font-semibold tracking-wide sm:block">{profile.fullName}</span>
          </Link>

          <ul className="hidden items-center gap-1 xl:flex">
            {navItems.map((n) => {
              const isActive = onHome && n.ids.includes(active);
              return (
                <li key={n.href}>
                  <a
                    href={hrefFor(n.href)}
                    onClick={(e) => {
                      if (onHome) {
                        e.preventDefault();
                        go(n.href);
                      }
                    }}
                    aria-current={isActive ? "true" : undefined}
                    className={cn("relative block rounded-full px-4 py-2 font-display text-[13px] font-medium transition-colors", isActive ? "text-fg" : "text-muted hover:text-fg")}
                  >
                    {isActive && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-gold/15 ring-1 ring-gold/40" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                    )}
                    <span className="relative">{n.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={contact.resume}
              download
              className="hidden items-center gap-2 rounded-full bg-gold px-4 py-2.5 font-display text-[13px] font-semibold text-[#080F1F] transition hover:shadow-[0_8px_30px_-6px_rgb(var(--gold)/0.7)] sm:inline-flex"
            >
              <Download size={15} /> Resume
            </a>
            <ThemeToggle />
            <button
              className="grid h-10 w-10 place-items-center rounded-full border border-line/15 xl:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[75] flex flex-col justify-center bg-bg/95 px-8 backdrop-blur-xl xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ul className="space-y-1">
              {navItems.map((n, i) => (
                <motion.li key={n.href} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.05 * i + 0.1 }}>
                  <a
                    href={hrefFor(n.href)}
                    onClick={(e) => {
                      if (onHome) e.preventDefault();
                      go(n.href);
                    }}
                    className="block py-2.5 font-display text-4xl font-semibold tracking-tight"
                  >
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={contact.resume} download className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-6 py-3.5 font-display text-sm font-semibold text-[#080F1F]">
              <Download size={16} /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
