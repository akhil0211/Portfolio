"use client";

import { ArrowUp, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { contact, footerLinks, profile, site, socials, articles } from "@/data/portfolio";
import { Monogram } from "@/components/ui/Monogram";
import { scrollToHash } from "@/lib/lenis";
import { usePathname } from "next/navigation";

export function Footer() {
  const onHome = usePathname() === "/";
  const links = footerLinks.filter((l) => (l.href === "#insights" ? articles.length > 0 : true));
  return (
    <footer className="relative border-t border-line/10 pb-10 pt-16">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Monogram size={56} />
            <p className="mt-6 max-w-sm font-serif text-2xl italic leading-snug">“{profile.headline}”</p>
            <p className="mt-4 text-sm text-muted">{profile.mbaProgram} · {profile.specialization}</p>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow mb-5">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-muted">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={onHome ? l.href : `/${l.href}`}
                    onClick={(e) => {
                      if (onHome) {
                        e.preventDefault();
                        scrollToHash(l.href);
                      }
                    }}
                    className="link-underline transition hover:text-fg"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow mb-5">Connect</p>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted transition hover:text-gold">
                  <Linkedin size={16} /> LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 break-all text-muted transition hover:text-gold">
                  <Mail size={16} /> {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-line/10 pt-8 text-xs text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <motion.button
            onClick={() => (onHome ? scrollToHash("#home") : window.scrollTo({ top: 0, behavior: "smooth" }))}
            aria-label="Back to top"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.92 }}
            className="group inline-flex items-center gap-3 rounded-full border border-line/15 py-2 pl-5 pr-2 font-display text-sm text-fg transition hover:border-gold/60"
          >
            Back to top
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gold text-[#080F1F] transition group-hover:-translate-y-0.5">
              <ArrowUp size={16} className="motion-safe:group-hover:animate-bounce" />
            </span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
