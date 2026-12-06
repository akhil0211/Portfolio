import { Reveal } from "./Reveal";
import { SplitText } from "./SplitText";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <header className={cn("mb-14 max-w-3xl sm:mb-20", align === "center" && "mx-auto text-center", className)}>
      <Reveal>
        <p className="eyebrow mb-5 flex items-center gap-3">
          <span aria-hidden className="h-px w-10 bg-gold" />
          {eyebrow}
        </p>
      </Reveal>
      <h2 className="text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
        <SplitText text={title} />
        {accent && (
          <>
            {" "}
            <span className="font-serif font-normal italic text-gold">
              <SplitText text={accent} delay={0.25} />
            </span>
          </>
        )}
      </h2>
      {subtitle && (
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>
        </Reveal>
      )}
    </header>
  );
}
