import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ProductCard } from "@/components/products/product-card";
import { Reveal } from "@/components/motion/reveal";
import { SectionShell } from "@/components/shared/section-shell";
import { products } from "@/content/products";

export function ProductsSection() {
  const [feature, ...rest] = products;

  if (!feature) return null;

  return (
    <SectionShell
      id="products"
      index="02"
      eyebrow="Digital products"
      title={
        <>
          Independent products, built <em className="italic">end to end</em>.
        </>
      }
      description="Interfaces, pipelines, and tooling I take from idea to a running service — each with its own design decisions, trade-offs, and case study."
      action={
        <Link
          href="/products"
          className="link-underline inline-flex items-center gap-1.5 pb-0.5 font-mono text-[0.68rem] tracking-[0.14em] text-foreground uppercase"
        >
          All products
          <ArrowRight aria-hidden="true" className="size-3" />
        </Link>
      }
      className="bg-muted/35"
    >
      <div className="space-y-14 sm:space-y-16">
        <ProductCard product={feature} index={1} featured />
        {rest.length ? (
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {rest.map((product, position) => (
              <Reveal key={product.slug} delay={position * 80}>
                <ProductCard product={product} index={position + 2} />
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </SectionShell>
  );
}
