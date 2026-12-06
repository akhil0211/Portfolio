"use client";

import { useCallback } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./Magnetic";
import { scrollToHash } from "@/lib/lenis";

type Props = {
  href?: string;
  variant?: "primary" | "ghost";
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  download?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  magnetic?: boolean;
  ariaLabel?: string;
};

/** Button / link with magnetic pull and a click ripple. */
export function Button({
  href,
  variant = "primary",
  children,
  className,
  external,
  download,
  type = "button",
  disabled,
  onClick,
  magnetic = true,
  ariaLabel,
}: Props) {
  const ripple = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const s = document.createElement("span");
    const size = Math.max(r.width, r.height);
    s.style.cssText = `position:absolute;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px;width:${size}px;height:${size}px;border-radius:9999px;background:currentColor;opacity:.25;transform:scale(0);animation:ripple .7s ease-out forwards;pointer-events:none`;
    el.appendChild(s);
    setTimeout(() => s.remove(), 750);
  }, []);

  const cls = cn(
    "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 font-display text-sm font-semibold tracking-wide transition-all duration-300 disabled:opacity-60 disabled:pointer-events-none",
    variant === "primary"
      ? "bg-gold text-[#080F1F] hover:shadow-[0_10px_40px_-8px_rgb(var(--gold)/0.7)]"
      : "border border-line/20 text-fg hover:border-gold/60 hover:text-gold",
    className,
  );

  const body = href ? (
    <a
      href={href}
      className={cls}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: true } : {})}
      onClick={(e) => {
        ripple(e);
        if (href.startsWith("#")) {
          e.preventDefault();
          scrollToHash(href);
          history.replaceState(null, "", href);
        }
        onClick?.();
      }}
    >
      {children}
    </a>
  ) : (
    <button
      type={type}
      className={cls}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={(e) => {
        ripple(e);
        onClick?.();
      }}
    >
      {children}
    </button>
  );

  return magnetic ? <Magnetic>{body}</Magnetic> : body;
}
