import { isDev } from "@/lib/utils";

/**
 * Dev-only marker for content that has not been supplied yet. In production
 * builds it renders nothing, so visitors never see unfinished sections.
 */
export function Placeholder({ label }: { label: string }) {
  if (!isDev) return null;
  return (
    <p className="rounded-xl border border-dashed border-gold/50 bg-gold/5 px-4 py-3 text-xs text-gold">
      <strong className="mr-1">ADD:</strong>
      {label} <span className="opacity-70">(edit src/data/portfolio.ts — hidden in production)</span>
    </p>
  );
}
