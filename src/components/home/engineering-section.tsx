import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { GitHubContributionGraph } from "@/components/github/github-contribution-graph";
import { Reveal } from "@/components/motion/reveal";
import { SectionShell } from "@/components/shared/section-shell";
import { siteConfig } from "@/config/site";
import {
  getGitHubContributions,
  GitHubContributionsError,
} from "@/lib/github";
import type { ExperienceEntry } from "@/types/content";
import type { GitHubContributionsResponse } from "@/types/github";

type EngineeringSectionProps = {
  experience: ExperienceEntry[];
};

type ContributionsState =
  | { contributions: GitHubContributionsResponse; errorMessage: null }
  | { contributions: null; errorMessage: string };

async function loadContributions(): Promise<ContributionsState> {
  try {
    return { contributions: await getGitHubContributions(), errorMessage: null };
  } catch (error) {
    // Keep the public message human — the raw API error stays in the build log.
    if (error instanceof Error) {
      console.warn(`[github] contributions unavailable: ${error.message}`);
    }
    return {
      contributions: null,
      errorMessage: "Contribution data is unavailable right now.",
    };
  }
}

export async function EngineeringSection({ experience }: EngineeringSectionProps) {
  const { contributions, errorMessage } = await loadContributions();
  const githubUrl = `https://github.com/${siteConfig.githubUsername}`;

  return (
    <SectionShell
      id="engineering"
      index="03"
      eyebrow="Engineering & open source"
      title={
        <>
          Work that runs in <em className="italic">real clusters</em>.
        </>
      }
      description="Controller code in CNCF projects, infrastructure that ships on a schedule, and the toolchain behind all of it."
      action={
        <Link
          href="/resume"
          className="link-underline inline-flex items-center gap-1.5 pb-0.5 font-mono text-[0.68rem] tracking-[0.14em] text-foreground uppercase"
        >
          Résumé
          <ArrowUpRight aria-hidden="true" className="size-3" />
        </Link>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-14">
        {/* Experience */}
        <div className="space-y-10">
          {experience.map((entry) => (
            <article key={`${entry.company}-${entry.role}`}>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
                <span className="eyebrow">{entry.period}</span>
                <span className="font-mono text-[0.66rem] tracking-[0.12em] text-muted-foreground uppercase">
                  {entry.location}
                </span>
              </div>

              <h3 className="mt-5 font-heading text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.1] font-normal tracking-[-0.015em]">
                {entry.role}
              </h3>

              <p className="mt-2 font-mono text-[0.72rem] tracking-[0.1em] text-primary uppercase">
                {entry.company}
                {entry.url ? (
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline ml-2 inline-flex items-center gap-1 text-muted-foreground normal-case hover:text-foreground"
                  >
                    {new URL(entry.url).hostname.replace("www.", "")}
                    <ArrowUpRight aria-hidden="true" className="size-3" />
                  </a>
                ) : null}
              </p>

              <p className="mt-4 max-w-2xl text-[0.95rem] leading-7 text-muted-foreground">
                {entry.summary}
              </p>

              <ul className="mt-6 space-y-0">
                {entry.highlights.map((highlight, position) => (
                  <li
                    key={highlight}
                    className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-t border-border/70 py-3 text-[0.9rem] leading-7 text-foreground/85"
                  >
                    <span className="font-mono text-[0.66rem] text-muted-foreground tabular-nums">
                      {String(position + 1).padStart(2, "0")}
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.66rem] tracking-[0.08em] text-foreground/70 uppercase">
                {entry.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Ecosystem + toolchain */}
        <div className="space-y-9">
          <section>
            <div className="flex items-center gap-4">
              <p className="eyebrow">CNCF ecosystem</p>
              <span aria-hidden="true" className="h-px flex-1 bg-border/80" />
            </div>
            <ul className="mt-4">
              {[
                { name: "Kyverno", note: "LFX mentee · controller code" },
                { name: "Project Contour", note: "Exploring" },
                { name: "Meshery", note: "Exploring" },
              ].map((item) => (
                <li
                  key={item.name}
                  className="flex items-baseline justify-between gap-4 border-t border-border/70 py-3"
                >
                  <span className="font-heading text-lg tracking-[-0.01em] text-foreground">
                    {item.name}
                  </span>
                  <span className="font-mono text-[0.64rem] tracking-[0.1em] text-muted-foreground uppercase">
                    {item.note}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <div className="flex items-center gap-4">
              <p className="eyebrow">Toolchain</p>
              <span aria-hidden="true" className="h-px flex-1 bg-border/80" />
            </div>
            <dl className="mt-4 space-y-3">
              {siteConfig.skills.groups.map((group) => (
                <div key={group.label} className="border-t border-border/70 pt-3">
                  <dt className="font-mono text-[0.64rem] tracking-[0.14em] text-muted-foreground uppercase">
                    {group.label}
                  </dt>
                  <dd className="mt-1.5 text-[0.88rem] leading-6 text-foreground/85">
                    {group.items.join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>

      {/* Contribution graph */}
      <Reveal delay={80} className="mt-14 border-t border-border pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="flex items-center gap-4">
            <p className="eyebrow">GitHub activity</p>
            <span aria-hidden="true" className="hidden h-px flex-1 bg-border/80 sm:block" />
          </div>
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="link-underline inline-flex items-center gap-1.5 pb-0.5 font-mono text-[0.68rem] tracking-[0.14em] text-foreground uppercase"
          >
            @{siteConfig.githubUsername}
            <ArrowUpRight aria-hidden="true" className="size-3" />
          </a>
        </div>

        <div className="mt-6">
          {contributions ? (
            <GitHubContributionGraph contributions={contributions} />
          ) : (
            <p className="max-w-xl font-mono text-[0.72rem] leading-6 tracking-[0.06em] text-muted-foreground uppercase">
              {errorMessage} Full history lives on GitHub.
            </p>
          )}
        </div>
      </Reveal>
    </SectionShell>
  );
}
