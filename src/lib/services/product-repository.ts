import { products } from "@/data/products";
import type { Product } from "@/types/product";

export interface ProductRepository {
  getProducts(): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | null>;
}

const staticProductRepository: ProductRepository = {
  async getProducts() {
    return products.filter((product) => product.published);
  },
  async getProductBySlug(slug) {
    return products.find((product) => product.published && product.slug === slug) ?? null;
  },
};

/** Swap this for an API-backed repository when the admin dashboard exists. */
export const productRepository: ProductRepository = staticProductRepository;
