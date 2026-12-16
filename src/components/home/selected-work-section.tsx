import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { Reveal } from "@/components/motion/reveal";
import { ProjectStatus } from "@/components/projects/project-status";
import { SectionShell } from "@/components/shared/section-shell";
import type { ContentEntry, ProjectFrontmatter } from "@/types/content";

type SelectedWorkSectionProps = {
  projects: Array<ContentEntry<ProjectFrontmatter>>;
};

/**
 * Editorial work showcase: one dominant feature project, then supporting
 * projects at a smaller proportion. Layouts differ on purpose — featured
 * work carries more visual weight than the rest.
 */
export function SelectedWorkSection({ projects }: SelectedWorkSectionProps) {
  const [feature, ...rest] = projects;

  return (
    <SectionShell
      id="work"
      index="01"
      eyebrow="Selected work"
      title={
        <>
          Engineering work, presented as <em className="italic">case studies</em>.
        </>
      }
      description="Backend systems, control planes, and interfaces — what each one does, the problem it solved, and how it was built."
      action={
        <Link
          href="/projects"
          className="link-underline inline-flex items-center gap-1.5 pb-0.5 font-mono text-[0.68rem] tracking-[0.14em] text-foreground uppercase"
        >
          All projects
          <ArrowRight aria-hidden="true" className="size-3" />
        </Link>
      }
    >
      {!feature ? (
        <EmptyState
          title="No projects published yet"
          description="The next build note will show up here."
        />
      ) : (
        <div className="space-y-14 sm:space-y-20">
          <Reveal>
            <FeatureProject project={feature} index={1} />
          </Reveal>

          {rest.length ? (
            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((project, position) => (
                <Reveal
                  key={project.slug}
                  delay={position * 80}
                  className="h-full"
                >
                  <SupportingProject project={project} index={position + 2} />
                </Reveal>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </SectionShell>
  );
}

function FeatureProject({
  project,
  index,
}: {
  project: ContentEntry<ProjectFrontmatter>;
  index: number;
}) {
  return (
    <article className="group grid gap-7 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-10">
      <Link
        href={project.url}
        aria-label={`Open case study: ${project.title}`}
        className="relative block aspect-[16/10] overflow-hidden border border-border bg-muted"
      >
        <Image
          src={project.coverImage ?? "/images/projects/project-placeholder.svg"}
          alt={`${project.title} preview`}
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute top-0 left-0 border-r border-b border-border bg-background/95 px-3 py-2 backdrop-blur-sm">
          <span className="font-mono text-[0.64rem] tracking-[0.18em] text-primary uppercase">
            Featured
          </span>
        </span>
      </Link>

      <div className="flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[0.7rem] tracking-[0.18em] text-muted-foreground tabular-nums">
              {String(index).padStart(2, "0")}
            </span>
            <span className="flex items-center gap-4">
              <span className="hidden font-mono text-[0.66rem] tracking-[0.1em] text-muted-foreground tabular-nums sm:inline">
                {project.timeline}
              </span>
              <ProjectStatus status={project.status} />
            </span>
          </div>

          <h3 className="mt-5 font-heading text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.04] font-normal tracking-[-0.02em]">
            <Link href={project.url} className="link-underline decoration-primary/70">
              {project.title}
            </Link>
          </h3>

          <p className="mt-4 text-[0.95rem] leading-7 text-muted-foreground">
            {project.excerpt}
          </p>

          <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.68rem] tracking-[0.08em] text-foreground/70 uppercase">
            {project.stack.slice(0, 5).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-4">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="link-underline inline-flex items-center gap-1.5 pb-0.5 font-mono text-[0.68rem] tracking-[0.14em] text-foreground uppercase"
            >
              {link.label}
              <ArrowRight
                aria-hidden="true"
                className="size-3 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          ))}
          <Link
            href={project.url}
            className="link-underline ml-auto inline-flex items-center gap-1.5 pb-0.5 font-mono text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase hover:text-foreground"
          >
            Case study
            <ArrowRight
              aria-hidden="true"
              className="size-3 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

function SupportingProject({
  project,
  index,
}: {
  project: ContentEntry<ProjectFrontmatter>;
  index: number;
}) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        href={project.url}
        aria-label={`Open case study: ${project.title}`}
        className="relative block aspect-[4/3] overflow-hidden border border-border bg-muted"
      >
        <Image
          src={project.coverImage ?? "/images/projects/project-placeholder.svg"}
          alt={`${project.title} preview`}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </Link>

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="font-mono text-[0.7rem] tracking-[0.18em] text-muted-foreground tabular-nums">
          {String(index).padStart(2, "0")}
        </span>
        <ProjectStatus status={project.status} />
      </div>

      <h3 className="mt-3 font-heading text-[1.6rem] leading-[1.1] font-normal tracking-[-0.015em]">
        <Link href={project.url} className="link-underline">
          {project.title}
        </Link>
      </h3>

      <p className="mt-3 text-[0.9rem] leading-7 text-muted-foreground">
        {project.excerpt}
      </p>

      <div className="mt-auto pt-5">
        <ul className="flex flex-wrap gap-x-3 gap-y-1 border-t border-border pt-4 font-mono text-[0.66rem] tracking-[0.08em] text-foreground/70 uppercase">
          {project.stack.slice(0, 4).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="link-underline inline-flex items-center gap-1 pb-0.5 font-mono text-[0.64rem] tracking-[0.14em] text-foreground uppercase"
            >
              {link.label}
              <ArrowRight
                aria-hidden="true"
                className="size-3 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          ))}
          <Link
            href={project.url}
            className="link-underline ml-auto inline-flex items-center gap-1 pb-0.5 font-mono text-[0.64rem] tracking-[0.14em] text-muted-foreground uppercase hover:text-foreground"
          >
            Case study
            <ArrowRight
              aria-hidden="true"
              className="size-3 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
