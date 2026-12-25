"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";
import { ProductCard } from "./product-card";

interface ProductCatalogueProps {
  products: Product[];
  ctaLabel: string;
  labels: { all: string; filter: string };
}

export function ProductCatalogue({ products, ctaLabel, labels }: ProductCatalogueProps) {
  const [category, setCategory] = useState<string>(labels.all);
  const categories = [labels.all, ...new Set(products.map((product) => product.category))];
  const visible = category === labels.all ? products : products.filter((product) => product.category === category);
  return (
    <>
      <div role="group" aria-label={labels.filter} className="mb-10 flex flex-wrap gap-2">
        {categories.map((name) => (
          <button key={name} type="button" aria-pressed={name === category} onClick={() => setCategory(name)} className={cn("h-11 rounded-full border px-5 transition-colors", name === category ? "border-forest bg-forest text-white" : "border-ink/25 hover:border-ink")}>
            {name}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-12 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-16">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} ctaLabel={ctaLabel} />
        ))}
      </div>
    </>
  );
}
