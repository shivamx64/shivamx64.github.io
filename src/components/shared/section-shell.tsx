import type { PropsWithChildren, ReactNode } from "react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

type SectionShellProps = PropsWithChildren<{
  id?: string;
  index?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  action?: ReactNode;
  className?: string;
  contentClassName?: string;
}>;

export function SectionShell({
  id,
  index,
  eyebrow,
  title,
  description,
  action,
  className,
  contentClassName,
  children,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn("section-anchor border-t border-border/70", className)}
    >
      <div className="content-width py-16 sm:py-20 lg:py-24">
        <Reveal>
          <SectionHeading
            index={index}
            eyebrow={eyebrow}
            title={title}
            description={description}
            action={action}
          />
        </Reveal>
        <Reveal delay={90} className={cn("mt-11 sm:mt-14", contentClassName)}>
          {children}
        </Reveal>
      </div>
    </section>
  );
}
