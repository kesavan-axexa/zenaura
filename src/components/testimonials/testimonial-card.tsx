import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { RatingStars } from "@/components/ui/rating-stars";
import type { Testimonial } from "@/types/testimonial";

export function TestimonialCard({ testimonial, sampleLabel }: { testimonial: Testimonial; sampleLabel: string }) {
  const { name, location, avatar, rating, quote, product, isSample } = testimonial;
  return (
    <figure>
      <div className="flex flex-wrap items-center gap-4">
        <RatingStars rating={rating} className="text-moss" />
        {isSample && <p className="rounded-full border border-ink/30 px-3 py-0.5 text-[0.8125rem]">{sampleLabel}</p>}
      </div>
      <blockquote className="mt-6 text-[clamp(1.75rem,4.1vw,4.25rem)] leading-[1.06] tracking-[-0.045em] text-balance">
        <p>{quote}</p>
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-4">
        {avatar && <ImageWithFallback src={avatar} alt="" width={56} height={56} className="size-14 rounded-full object-cover" />}
        <span>
          <span className="block font-medium">{name}</span>
          <span className="block text-muted">{[location, product].filter(Boolean).join(", ")}</span>
        </span>
      </figcaption>
    </figure>
  );
}
