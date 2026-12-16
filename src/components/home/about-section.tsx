import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SectionShell } from "@/components/shared/section-shell";
import { siteConfig } from "@/config/site";

export function AboutSection() {
  return (
    <SectionShell
      id="about"
      index="05"
      eyebrow="About"
      title={
        <>
          Build small enough to <em className="italic">debug</em>.
        </>
      }
      description={siteConfig.about.summary}
      action={
        <Link
          href="/about"
          className="link-underline inline-flex items-center gap-1.5 pb-0.5 font-mono text-[0.68rem] tracking-[0.14em] text-foreground uppercase"
        >
          More about me
          <ArrowRight aria-hidden="true" className="size-3" />
        </Link>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-14">
        <div className="max-w-2xl space-y-5 text-[1rem] leading-8 text-foreground/85">
          {siteConfig.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div>
          <div className="flex items-center gap-4">
            <p className="eyebrow">Working principles</p>
            <span aria-hidden="true" className="h-px flex-1 bg-border/80" />
          </div>
          <ol className="mt-4">
            {siteConfig.about.principles.map((principle, position) => (
              <li
                key={principle}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-t border-border/70 py-3.5 text-[0.92rem] leading-7 text-foreground/85"
              >
                <span className="font-mono text-[0.66rem] text-muted-foreground tabular-nums">
                  {String(position + 1).padStart(2, "0")}
                </span>
                <span>{principle}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SectionShell>
  );
}
