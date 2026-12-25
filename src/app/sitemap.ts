import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { productRepository } from "@/lib/services/product-repository";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await productRepository.getProducts();
  const paths = ["/", "/products", "/contact", "/privacy", "/terms", ...products.map(({ slug }) => `/products/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteConfig.url).toString() }));
}
