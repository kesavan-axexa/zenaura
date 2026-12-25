import { SectionReveal } from "@/components/motion/section-reveal";
import { TestimonialCarousel } from "@/components/testimonials/testimonial-carousel";
import type { SectionIntro } from "@/types/content";
import type { Testimonial } from "@/types/testimonial";

interface TestimonialSectionProps extends SectionIntro {
  testimonials: Testimonial[];
  sampleLabel: string;
  labels: { previous: string; next: string };
}

export function TestimonialSection({ title, testimonials, ...carousel }: TestimonialSectionProps) {
  if (testimonials.length === 0) return null;
  return (
    <section id="reviews" className="gutter section-space grid gap-10 lg:grid-cols-[1fr_2.4fr] lg:gap-20">
      <SectionReveal>
        <h2 className="text-title lg:pt-1">{title}</h2>
      </SectionReveal>
      <SectionReveal>
        <TestimonialCarousel testimonials={testimonials} {...carousel} />
      </SectionReveal>
    </section>
  );
}
