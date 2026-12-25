import Link from "next/link";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { RatingStars } from "@/components/ui/rating-stars";
import { cn, formatPrice } from "@/lib/utils";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  ctaLabel: string;
  /** Large card with a botanical backdrop. */
  featured?: boolean;
  className?: string;
}

export function ProductCard({ product, ctaLabel, featured = false, className }: ProductCardProps) {
  const href = product.href ?? `/products/${product.slug}`;
  return (
    <article className={cn("group relative flex flex-col", className)}>
      <div className={cn("relative rounded-[var(--radius-frame)] bg-stone", featured ? "aspect-4/5 lg:aspect-auto lg:min-h-0 lg:flex-1" : "aspect-4/5")}>
        {featured && (
          <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
            <ImageWithFallback src="/images/gallery/eucalyptus.webp" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[70%_60%] opacity-70 mix-blend-multiply" />
          </div>
        )}
        {product.badge && <p className="absolute top-4 left-4 z-10 rounded-full bg-sage px-3 py-1 text-[0.8125rem] text-forest">{product.badge}</p>}
        <div className={cn("absolute inset-0 transition-transform duration-700 ease-calm group-focus-within:-translate-y-[4%] group-focus-within:scale-[1.06] group-hover:-translate-y-[4%] group-hover:scale-[1.06]", featured && "inset-[4%]")}>
          <ImageWithFallback src={product.image} alt={`${product.name} packaging`} fill sizes={featured ? "(min-width: 1024px) 45vw, 90vw" : "(min-width: 1024px) 24vw, 46vw"} className="object-contain drop-shadow-[0_22px_18px_rgb(14_44_3/0.22)]" />
        </div>
      </div>
      <div className={cn("pt-4", featured && "lg:flex lg:items-end lg:justify-between lg:gap-8")}>
        <div>
          <p className="text-[0.9rem] text-muted">{product.category}</p>
          <h3 className={cn("mt-0.5 leading-tight tracking-tight", featured ? "text-title" : "text-[1.15rem] font-medium")}>
            <Link href={href} className="after:absolute after:inset-0 after:rounded-[var(--radius-frame)] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-pine">
              {product.name}
            </Link>
          </h3>
          <p className={cn("mt-1.5 max-w-[38ch] text-[0.975rem] leading-snug text-muted", !featured && "max-sm:hidden")}>{product.description}</p>
          {product.rating !== undefined && <RatingStars rating={product.rating} reviewCount={product.reviewCount} className="mt-2 text-moss" />}
        </div>
        <div className="mt-2.5 flex shrink-0 flex-wrap items-baseline gap-x-5 gap-y-1">
          <p className="font-medium">{formatPrice(product.price)}</p>
          <span aria-hidden="true" className="link-line text-pine group-hover:underline-offset-8 max-sm:hidden">{ctaLabel}</span>
        </div>
      </div>
    </article>
  );
}
