import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description: string;
  className?: string;
  actions?: ReactNode;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  className,
  actions,
}: PageHeaderProps) {
  return (
    <header
      className={cn("content-width border-t border-border/70 pt-10 pb-2 sm:pt-14", className)}
    >
      <Reveal>
        <div className="flex items-center gap-4">
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <span aria-hidden="true" className="h-px flex-1 bg-border/80" />
        </div>

        <div className="mt-8 grid gap-x-10 gap-y-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
          <h1 className="font-heading text-[clamp(2.1rem,5vw,3.6rem)] leading-[1.03] font-normal tracking-[-0.02em] text-balance text-foreground">
            {title}
          </h1>
          <p className="max-w-xl text-[0.97rem] leading-7 text-muted-foreground">
            {description}
          </p>
        </div>

        {actions ? (
          <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>
        ) : null}
      </Reveal>
    </header>
  );
}
