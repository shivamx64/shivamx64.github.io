import { PageHeader } from "@/components/shared/page-header";
import { Reveal } from "@/components/motion/reveal";
import { ProductCard } from "@/components/products/product-card";
import { products } from "@/content/products";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Products",
  description:
    "Digital products designed, engineered, and shipped independently — media infrastructure, component libraries, and developer tools.",
  pathname: "/products",
});

export default function ProductsPage() {
  return (
    <div className="pb-6">
      <PageHeader
        eyebrow="Products"
        title="Products designed and engineered end to end."
        description="Each one starts as a problem I want solved and ends as something people can actually use — interface, infrastructure, and everything in between."
      />

      <div className="content-width space-y-14 pt-12 pb-16 sm:space-y-16">
        {products.map((product, position) => (
          <Reveal key={product.slug} delay={position === 0 ? 0 : 60}>
            <ProductCard
              product={product}
              index={position + 1}
              featured={position === 0}
            />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
