import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SectionShell } from "@/components/shared/section-shell";
import { nowEntries, nowMeta, type NowStatus } from "@/content/now";
import { cn } from "@/lib/utils";

const statusLabel: Record<NowStatus, string> = {
  building: "Building",
  exploring: "Exploring",
  reading: "Reading",
};

const statusTone: Record<NowStatus, string> = {
  building: "text-emerald-700 dark:text-emerald-300",
  exploring: "text-sky-700 dark:text-sky-300",
  reading: "text-muted-foreground",
};

export function NowSection() {
  return (
    <SectionShell
      id="now"
      index="03"
      eyebrow="Currently building"
      title={
        <>
          What is on the <em className="italic">bench</em> right now.
        </>
      }
      description={nowMeta.intro}
      action={
        <span className="font-mono text-[0.64rem] tracking-[0.12em] text-muted-foreground uppercase">
          {nowMeta.updatedLabel}
        </span>
      }
    >
      <ol className="border-t border-border">
        {nowEntries.map((entry, position) => {
          const inner = (
            <>
              <span className="font-mono text-[0.66rem] tracking-[0.14em] uppercase tabular-nums md:w-28 md:shrink-0">
                <span className={cn("md:hidden", statusTone[entry.status])}>
                  {statusLabel[entry.status]}
                </span>
                <span className={cn("hidden md:inline", statusTone[entry.status])}>
                  {statusLabel[entry.status]}
                </span>
              </span>

              <span className="min-w-0">
                <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-heading text-[1.45rem] leading-tight tracking-[-0.015em] text-foreground">
                    {entry.title}
                  </span>
                  <span className="font-mono text-[0.64rem] tracking-[0.14em] text-muted-foreground uppercase">
                    {String(position + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="mt-2 block max-w-2xl text-[0.92rem] leading-7 text-muted-foreground">
                  {entry.note}
                </span>
                <span className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.64rem] tracking-[0.08em] text-foreground/65 uppercase">
                  {entry.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </span>
              </span>

              {entry.href ? (
                <span
                  aria-hidden="true"
                  className="hidden text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-foreground md:block"
                >
                  <ArrowUpRight className="size-4" />
                </span>
              ) : null}
            </>
          );

          const className =
            "group grid gap-x-6 gap-y-2 border-b border-border/70 py-6 md:grid-cols-[7rem_minmax(0,1fr)_1.5rem] md:items-start transition-colors duration-200";

          return (
            <li key={entry.title}>
              {entry.href ? (
                <Link href={entry.href} className={className}>
                  {inner}
                </Link>
              ) : (
                <div className={className}>{inner}</div>
              )}
            </li>
          );
        })}
      </ol>
    </SectionShell>
  );
}
