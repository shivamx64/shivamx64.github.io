import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { productStatusLabels, type Product, type ProductTone } from "@/content/products";
import { cn } from "@/lib/utils";

/**
 * Each product gets an identity plate: a tinted typographic panel with the
 * wordmark, status, and an inset product shot. Deliberately different from
 * the screenshot-led work cards so the two sections never read as duplicates.
 */
const toneStyles: Record<
  ProductTone,
  { bar: string; plate: string; index: string }
> = {
  signal: {
    bar: "bg-primary",
    plate: "bg-primary/[0.06]",
    index: "text-primary",
  },
  azure: {
    bar: "bg-sky-600 dark:bg-sky-400",
    plate: "bg-sky-500/[0.08] dark:bg-sky-400/[0.07]",
    index: "text-sky-700 dark:text-sky-300",
  },
  moss: {
    bar: "bg-emerald-600 dark:bg-emerald-400",
    plate: "bg-emerald-500/[0.08] dark:bg-emerald-400/[0.07]",
    index: "text-emerald-700 dark:text-emerald-300",
  },
  violet: {
    bar: "bg-violet-600 dark:bg-violet-400",
    plate: "bg-violet-500/[0.08] dark:bg-violet-400/[0.07]",
    index: "text-violet-700 dark:text-violet-300",
  },
};

type ProductCardProps = {
  product: Product;
  index: number;
  /** Larger plate proportions for the leading product. */
  featured?: boolean;
  className?: string;
};

export function ProductCard({ product, index, featured = false, className }: ProductCardProps) {
  const tone = toneStyles[product.tone];
  const caseStudy = product.caseStudy;
  const hasImage = Boolean(product.image);

  return (
    <article className={cn("group flex h-full flex-col", className)}>
      <div className={cn("relative overflow-hidden border border-border", tone.plate)}>
        <span aria-hidden="true" className={cn("absolute inset-x-0 top-0 z-20 h-1", tone.bar)} />

        <div
          className={cn(
            "relative",
            featured ? "aspect-[16/10] sm:aspect-[16/9]" : "aspect-[4/3] sm:aspect-[16/10]",
          )}
        >
          {hasImage && featured ? (
            <div className="absolute inset-y-0 right-0 w-[46%] border-l border-border">
              <Image
                src={product.image!}
                alt={`${product.name} — ${product.tagline}`}
                fill
                sizes="(min-width: 1024px) 34vw, (min-width: 640px) 40vw, 46vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
          ) : null}

          <div
            className={cn(
              "relative z-10 flex h-full flex-col justify-between p-5 sm:p-6",
              hasImage && featured && "pr-[50%]",
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <span
                className={cn(
                  "font-mono text-[0.68rem] tracking-[0.18em] tabular-nums",
                  tone.index,
                )}
              >
                {String(index).padStart(2, "0")}
              </span>
              <span className="border border-border bg-background/90 px-2 py-1 font-mono text-[0.6rem] tracking-[0.16em] uppercase backdrop-blur-sm">
                {productStatusLabels[product.status]}
              </span>
            </div>

            <div>
              <p className="font-mono text-[0.62rem] tracking-[0.16em] text-muted-foreground uppercase">
                {product.category}
              </p>
              <h3
                className={cn(
                  "mt-2 font-heading font-normal tracking-[-0.02em] text-balance",
                  featured
                    ? "text-[clamp(2rem,4.4vw,3.4rem)] leading-[0.98]"
                    : "text-[clamp(1.7rem,3.2vw,2.5rem)] leading-[1.02]",
                )}
              >
                {caseStudy ? (
                  <Link href={caseStudy} className="link-underline decoration-primary/70">
                    {product.name}
                  </Link>
                ) : (
                  product.name
                )}
              </h3>
              {!featured ? (
                <p className="mt-2.5 max-w-[26ch] text-[0.86rem] leading-6 text-foreground/75">
                  {product.tagline}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <p
          className={cn(
            "text-[0.95rem] leading-7 text-muted-foreground",
            featured && "max-w-3xl sm:text-[1rem]",
          )}
        >
          {product.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.66rem] tracking-[0.08em] text-foreground/70 uppercase">
          {product.stack.slice(0, featured ? 6 : 4).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-4">
          {product.links.map((link) => (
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
          {caseStudy ? (
            <Link
              href={caseStudy}
              className="link-underline ml-auto inline-flex items-center gap-1.5 pb-0.5 font-mono text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase hover:text-foreground"
            >
              Case study
              <ArrowRight
                aria-hidden="true"
                className="size-3 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
