"use client";

import { SliderControl } from "@/components/ui/slider-control";
import { useCarousel } from "@/hooks/use-carousel";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types/testimonial";
import { TestimonialCard } from "./testimonial-card";

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
  sampleLabel: string;
  labels: { previous: string; next: string };
}

/** All quotes share one grid cell, so the height never jumps between them. */
export function TestimonialCarousel({ testimonials, sampleLabel, labels }: TestimonialCarouselProps) {
  const { index, next, previous } = useCarousel(testimonials.length);
  return (
    <div>
      <div className="grid" aria-live="polite">
        {testimonials.map((testimonial, position) => (
          <div key={testimonial.id} inert={position !== index} aria-hidden={position !== index} className={cn("col-start-1 row-start-1 transition duration-700 ease-calm", position === index ? "opacity-100" : "translate-y-4 opacity-0")}>
            <TestimonialCard testimonial={testimonial} sampleLabel={sampleLabel} />
          </div>
        ))}
      </div>
      <SliderControl index={index} total={testimonials.length} onNext={next} onPrevious={previous} labels={labels} className="mt-10 max-w-sm" />
    </div>
  );
}
