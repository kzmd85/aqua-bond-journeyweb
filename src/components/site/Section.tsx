import { type ReactNode } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
  variant?: "default" | "deep";
}

export function Section({ id, eyebrow, title, children, className, variant = "default" }: SectionProps) {
  const ref = useReveal<HTMLElement>();
  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        "reveal scroll-mt-24 py-20 md:py-28 px-6",
        variant === "deep" && "bg-deep text-primary-foreground",
        className
      )}
    >
      <div className="mx-auto max-w-5xl">
        {eyebrow && (
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-primary">
            <span className="size-1.5 rounded-full bg-primary" /> {eyebrow}
          </div>
        )}
        <h2 className="text-3xl md:text-5xl font-bold text-balance mb-6">{title}</h2>
        <div className="prose-section text-base md:text-lg leading-relaxed">{children}</div>
      </div>
    </section>
  );
}
