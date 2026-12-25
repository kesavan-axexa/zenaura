import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { PrepaidNotice } from "@/components/products/prepaid-notice";
import { ProductCatalogue } from "@/components/products/product-catalogue";
import { prepaidNotice } from "@/data/brand";
import { interfaceText } from "@/data/interface";
import { productRepository } from "@/lib/services/product-repository";

const { catalogue, discoverProduct } = interfaceText;

export const metadata: Metadata = { title: "Products", description: catalogue.description, alternates: { canonical: "/products" } };

export default async function ProductsPage() {
  const products = await productRepository.getProducts();
  return (
    <>
      <PageHero title={catalogue.title} description={catalogue.description} image={{ src: "/images/gallery/ferns.webp", alt: "" }} />
      <section className="gutter py-14 lg:py-20">
        <h2 className="sr-only">Products</h2>
        <ProductCatalogue products={products} ctaLabel={discoverProduct} labels={catalogue.filters} />
        <PrepaidNotice {...prepaidNotice} className="mt-16" />
      </section>
    </>
  );
}
