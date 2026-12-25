import Image from "next/image";
import { CheckGlyph } from "@/components/icons/glyphs";
import { SectionReveal } from "@/components/motion/section-reveal";
import { ProductViewer } from "@/components/three/product-viewer";
import { ButtonLink } from "@/components/ui/button";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { RatingStars } from "@/components/ui/rating-stars";
import { formatPrice, padNumber } from "@/lib/utils";
import type { NoticeContent } from "@/types/content";
import type { Availability, Product } from "@/types/product";
import { PrepaidNotice } from "./prepaid-notice";

interface ProductDetailProps {
  product: Product;
  brand: string;
  text: {
    enquire: string;
    benefits: string;
    ingredients: string;
    usage: string;
    viewer: { hint: string; control: string };
    availability: Record<Availability, string>;
  };
  notice: NoticeContent;
}

export function ProductDetail({ product, brand, text, notice }: ProductDetailProps) {
  const [detailImage] = product.gallery ?? [];
  return (
    <article>
      <div className="frame on-dark bg-night text-white">
        <Image src="/images/hero/forest.webp" alt="" fill preload sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-night/90 to-transparent" />
        <div className="gutter relative grid items-center gap-8 pt-28 pb-12 lg:min-h-[calc(100svh-3.25rem)] lg:grid-cols-2 lg:gap-16 lg:pb-14">
          <ProductViewer packaging={product.packaging} brand={brand} image={{ src: product.image, alt: `${product.name} packaging` }} labels={text.viewer} />
          <div>
            <p className="text-sage">{product.category}</p>
            <h1 className="mt-2 text-[clamp(2.75rem,6.4vw,6.5rem)] leading-[0.93] tracking-[-0.06em]">{product.name}</h1>
            {product.story && <p className="mt-6 max-w-[40ch] text-lead text-white/85">{product.story}</p>}
            {product.rating !== undefined && <RatingStars rating={product.rating} reviewCount={product.reviewCount} className="mt-5 text-sage" />}
            <p className="mt-7 flex flex-wrap items-baseline gap-x-4 text-white/80">
              <span className="text-title text-white">{formatPrice(product.price)}</span>
              {product.size && <span>{product.size}</span>}
              <span>{text.availability[product.availability]}</span>
            </p>
            <ButtonLink href={`/contact?product=${product.id}`} on="dark" className="mt-7">{text.enquire}</ButtonLink>
          </div>
        </div>
      </div>
      <div className="gutter section-space grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        {detailImage && (
          <SectionReveal effect="image" className="relative aspect-4/5 overflow-hidden rounded-[var(--radius-frame)] bg-stone max-lg:order-2">
            <ImageWithFallback src={detailImage.src} alt={detailImage.alt} fill sizes="(min-width: 1024px) 38vw, 92vw" className="object-cover" />
          </SectionReveal>
        )}
        <div className="space-y-14">
          {product.usage && (
            <section>
              <h2 className="text-title">{text.usage}</h2>
              <ol className="mt-5">
                {product.usage.map((step, index) => (
                  <li key={step} className="grid grid-cols-[3rem_1fr] border-t border-ink/20 py-4 text-[1.15rem]">
                    <span className="text-moss tabular-nums">{padNumber(index + 1)}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </section>
          )}
          <div className="grid gap-14 sm:grid-cols-2 sm:gap-8">
            {product.benefits && (
              <section>
                <h2 className="text-title">{text.benefits}</h2>
                <ul className="mt-5 space-y-2.5">
                  {product.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-3"><CheckGlyph className="mt-1 size-5 shrink-0 text-moss" />{benefit}</li>
                  ))}
                </ul>
              </section>
            )}
            {product.ingredients && (
              <section>
                <h2 className="text-title">{text.ingredients}</h2>
                <ul className="mt-5 space-y-2.5">
                  {product.ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}
                </ul>
              </section>
            )}
          </div>
          <PrepaidNotice {...notice} stacked />
        </div>
      </div>
    </article>
  );
}
