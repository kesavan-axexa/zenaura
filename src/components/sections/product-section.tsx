import { PrepaidNotice } from "@/components/products/prepaid-notice";
import { ProductGrid } from "@/components/products/product-grid";
import { SectionReveal } from "@/components/motion/section-reveal";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import type { LinkItem, NoticeContent, ProductSectionContent } from "@/types/content";
import type { Product } from "@/types/product";

interface ProductSectionProps extends ProductSectionContent {
  products: Product[];
  cardCta: string;
  viewAll: LinkItem;
  notice: NoticeContent;
}

export function ProductSection({ title, description, products, cardCta, viewAll, notice }: ProductSectionProps) {
  return (
    <section id="products" className="gutter section-space">
      <SectionReveal className="mb-12 lg:mb-16">
        <SectionHeading title={title} description={description} split />
      </SectionReveal>
      <ProductGrid products={products} ctaLabel={cardCta} layout="editorial" />
      <ButtonLink href={viewAll.href} className="mt-12">{viewAll.label}</ButtonLink>
      <PrepaidNotice {...notice} className="mt-14" />
    </section>
  );
}
