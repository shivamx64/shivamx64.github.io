import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { BlogListItem } from "@/components/blog/blog-list-item";
import { Reveal } from "@/components/motion/reveal";
import { SectionShell } from "@/components/shared/section-shell";
import type { BlogPost } from "@/types/blog";
import type { ContentEntry, PaperFrontmatter } from "@/types/content";

type WritingSectionProps = {
  posts: BlogPost[];
  papers: Array<ContentEntry<PaperFrontmatter>>;
};

/** Recent essays and paper notes, presented as one editorial reading surface. */
export function WritingSection({ posts, papers }: WritingSectionProps) {
  return (
    <SectionShell
      id="writing"
      index="05"
      eyebrow="Writing & notes"
      title={
        <>
          Thinking in <em className="italic">public</em>.
        </>
      }
      description="Backend behavior, distributed systems, and the papers behind them — written down while the details are still fresh."
      action={
        <Link
          href="/blog"
          className="link-underline inline-flex items-center gap-1.5 pb-0.5 font-mono text-[0.68rem] tracking-[0.14em] text-foreground uppercase"
        >
          All writing
          <ArrowRight aria-hidden="true" className="size-3" />
        </Link>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-14">
        <div>
          {posts.length ? (
            <div>
              {posts.map((post) => (
                <BlogListItem key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p className="border-t border-border py-6 text-sm leading-7 text-muted-foreground">
              New notes are being drafted. They will land here first.
            </p>
          )}
        </div>

        <Reveal delay={80}>
          <div className="flex items-center gap-4 lg:pt-1">
            <p className="eyebrow">Papershelf</p>
            <span aria-hidden="true" className="h-px flex-1 bg-border/80" />
          </div>

          <ul className="mt-4">
            {papers.map((paper) => (
              <li key={paper.slug} className="border-t border-border/70">
                <Link
                  href={paper.url}
                  className="group flex items-start justify-between gap-4 py-4"
                >
                  <span className="min-w-0">
                    <span className="block font-heading text-[1.2rem] leading-snug tracking-[-0.01em] text-foreground">
                      {paper.title}
                    </span>
                    <span className="mt-1.5 block text-[0.85rem] leading-6 text-muted-foreground">
                      {paper.focus}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/papershelf"
            className="link-underline mt-5 inline-flex items-center gap-1.5 pb-1 font-mono text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase hover:text-foreground"
          >
            Open the papershelf
            <ArrowRight aria-hidden="true" className="size-3" />
          </Link>
        </Reveal>
      </div>
    </SectionShell>
  );
}
