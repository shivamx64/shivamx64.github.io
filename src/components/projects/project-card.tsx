import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ProjectStatus } from "@/components/projects/project-status";
import { cn } from "@/lib/utils";
import type { ContentEntry, ProjectFrontmatter } from "@/types/content";

type ProjectCardProps = {
  project: ContentEntry<ProjectFrontmatter>;
  index: number;
};

/** Case-study row for the projects index: alternating editorial composition. */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const projectImage = project.coverImage ?? "/images/projects/project-placeholder.svg";
  const flip = index % 2 === 1;

  return (
    <article className="group grid gap-6 border-t border-border pt-9 first:border-t-0 first:pt-0 lg:grid-cols-2 lg:gap-10">
      <Link
        href={project.url}
        aria-label={`Open ${project.title}`}
        className={cn(
          "relative block aspect-[16/10] overflow-hidden border border-border bg-muted",
          flip && "lg:order-2",
        )}
      >
        <Image
          src={projectImage}
          alt={`${project.title} preview`}
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute top-0 left-0 border-r border-b border-border bg-background/95 px-3 py-2 font-mono text-[0.64rem] tracking-[0.18em] text-primary tabular-nums uppercase backdrop-blur-sm">
          {String(index + 1).padStart(2, "0")}
        </span>
      </Link>

      <div className="flex min-w-0 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ProjectStatus status={project.status} />
          <span className="font-mono text-[0.66rem] tracking-[0.1em] text-muted-foreground tabular-nums">
            {project.timeline}
          </span>
        </div>

        <h2 className="mt-4 font-heading text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.04] font-normal tracking-[-0.02em]">
          <Link href={project.url} className="link-underline decoration-primary/70">
            {project.title}
          </Link>
        </h2>

        <p className="mt-4 max-w-xl text-[0.95rem] leading-7 text-muted-foreground">
          {project.excerpt}
        </p>

        {project.metrics.length ? (
          <ul className="mt-5 space-y-0">
            {project.metrics.slice(0, 3).map((metric) => (
              <li
                key={metric}
                className="flex gap-3 border-t border-border/70 py-2.5 text-[0.88rem] leading-6 text-foreground/85"
              >
                <span aria-hidden="true" className="mt-2 size-1 shrink-0 bg-primary" />
                <span>{metric}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.66rem] tracking-[0.08em] text-foreground/70 uppercase">
          {project.stack.slice(0, 6).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-4">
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
