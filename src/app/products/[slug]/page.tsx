import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/products/product-detail";
import { ProductGrid } from "@/components/products/product-grid";
import { siteConfig } from "@/config/site";
import { prepaidNotice } from "@/data/brand";
import { interfaceText } from "@/data/interface";
import { productRepository } from "@/lib/services/product-repository";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return (await productRepository.getProducts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await productRepository.getProductBySlug((await params).slug);
  if (!product) return {};
  return { title: product.name, description: product.description, alternates: { canonical: `/products/${product.slug}` } };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await productRepository.getProductBySlug((await params).slug);
  if (!product) notFound();
  const related = (await productRepository.getProducts()).filter((item) => item.id !== product.id).slice(0, 3);
  return (
    <>
      <ProductDetail product={product} brand={siteConfig.name} text={interfaceText.product} notice={prepaidNotice} />
      <section className="gutter pb-24 lg:pb-36">
        <h2 className="mb-10 text-display">{interfaceText.product.related}</h2>
        <ProductGrid products={related} ctaLabel={interfaceText.discoverProduct} />
      </section>
    </>
  );
}
