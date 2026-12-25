import { SectionReveal } from "@/components/motion/section-reveal";
import type { Product } from "@/types/product";
import { ProductCard } from "./product-card";

interface ProductGridProps {
  products: Product[];
  ctaLabel: string;
  /** "editorial" gives the first product a double-size card. */
  layout?: "editorial" | "even";
}

export function ProductGrid({ products, ctaLabel, layout = "even" }: ProductGridProps) {
  const editorial = layout === "editorial";
  return (
    <SectionReveal effect="stagger" className={editorial ? "grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4 lg:gap-x-5" : "grid grid-cols-2 gap-x-3 gap-y-12 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-16"}>
      {products.map((product, index) => {
        const featured = editorial && index === 0;
        return <ProductCard key={product.id} product={product} ctaLabel={ctaLabel} featured={featured} className={featured ? "col-span-2 lg:row-span-2" : undefined} />;
      })}
    </SectionReveal>
  );
}
