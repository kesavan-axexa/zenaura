"use client";

import Link from "next/link";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { SliderControl } from "@/components/ui/slider-control";
import { useCarousel } from "@/hooks/use-carousel";
import type { Product } from "@/types/product";

interface ProductSliderProps {
  products: Pick<Product, "id" | "name" | "slug" | "image" | "category">[];
  linkLabel: string;
  labels: { previous: string; next: string };
}

export function ProductSlider({ products, linkLabel, labels }: ProductSliderProps) {
  const { index, next, previous } = useCarousel(products.length);
  const product = products[index];
  if (!product) return null;
  return (
    <div>
      <SliderControl index={index} total={products.length} onNext={next} onPrevious={previous} labels={labels} on="dark" className="mb-3 px-4 max-lg:text-ink max-lg:[&_button]:border-ink/25 max-lg:[&_button>span]:bg-forest max-lg:[&_button>span]:text-white" />
      <div className="relative h-60 overflow-hidden lg:max-xl:h-48 rounded-[var(--radius-frame)] bg-stone p-5 text-ink" aria-live="polite">
        <div key={product.id} className="contents">
          <p className="relative z-10 max-w-[9ch] text-[1.4rem] leading-[1.12] lg:max-xl:text-[1.2rem] font-medium tracking-tight">{product.name}</p>
          <div className="absolute top-0 -right-3 h-[116%] w-3/5 lg:max-xl:w-1/2">
            <ImageWithFallback src={product.image} alt="" fill sizes="240px" className="object-contain" />
          </div>
          <Link href={`/products/${product.slug}`} className="link-line absolute bottom-5 left-5 z-10 font-medium text-pine">
            {linkLabel}
            <span className="sr-only">: {product.name}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
