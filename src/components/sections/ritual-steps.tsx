import Image from "next/image";
import { RootIllustration } from "@/components/icons/root-illustration";
import { GrowOnScroll } from "@/components/motion/grow-on-scroll";
import { SectionReveal } from "@/components/motion/section-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { padNumber } from "@/lib/utils";
import type { RitualContent } from "@/types/content";

export function RitualSteps({ title, description, image, steps }: RitualContent) {
  return (
    <section id="ritual" className="gutter section-space grid gap-14 lg:grid-cols-2 lg:gap-20">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <SectionReveal>
          <SectionHeading title={title} description={description} />
        </SectionReveal>
        <SectionReveal effect="image" className="relative mt-10 aspect-3/2 overflow-hidden rounded-[var(--radius-frame)] bg-night">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" />
        </SectionReveal>
      </div>
      <div className="relative">
        <GrowOnScroll axis="y" className="absolute inset-y-0 left-0 w-14 lg:w-20">
          <RootIllustration variant="vertical" stretch className="size-full text-moss" />
        </GrowOnScroll>
        <ol className="space-y-20 py-4 pl-20 lg:space-y-40 lg:py-16 lg:pl-36">
          {steps.map((step, index) => (
            <li key={step.title}>
              <SectionReveal>
                <p className="text-moss tabular-nums">{padNumber(index + 1)}</p>
                <h3 className="mt-1 text-[clamp(2.4rem,5vw,4.75rem)] leading-none tracking-[-0.05em]">{step.title}</h3>
                <p className="mt-4 max-w-[36ch] text-lead text-muted">{step.description}</p>
                <p className="mt-4 w-fit rounded-full bg-sage px-4 py-1 text-[0.9rem] text-forest">{step.moment}</p>
              </SectionReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
