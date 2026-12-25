import Image from "next/image";
import { Parallax } from "@/components/motion/parallax";
import { SectionReveal } from "@/components/motion/section-reveal";
import type { AboutContent } from "@/types/content";

interface AboutSectionProps extends AboutContent {
  category: string;
}

export function AboutSection({ title, lead, paragraphs, principles, image, detailImage, category }: AboutSectionProps) {
  return (
    <section id="about">
      <div className="frame flex h-[clamp(26rem,82vh,52rem)] items-end bg-night text-white">
        <Parallax>
          <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover" />
        </Parallax>
        <div className="absolute inset-0 bg-linear-to-t from-night/90 via-night/25 to-night/15" />
        <h2 className="gutter relative w-full pb-8 text-[clamp(3.4rem,11.6vw,12rem)] leading-[0.86] tracking-[-0.065em] uppercase lg:pb-12">{title}</h2>
      </div>
      <div className="gutter section-space grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <SectionReveal effect="image" className="relative aspect-4/5 overflow-hidden rounded-[var(--radius-frame)] max-lg:order-2">
          <Image src={detailImage.src} alt={detailImage.alt} fill sizes="(min-width: 1024px) 36vw, 92vw" className="object-cover" />
        </SectionReveal>
        <div>
          <SectionReveal>
            <p className="max-w-[24ch] text-[clamp(1.75rem,3.4vw,3.25rem)] leading-[1.08] tracking-[-0.04em]">{lead}</p>
            <div className="mt-8 grid gap-5 text-muted md:grid-cols-2 md:gap-8">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </SectionReveal>
          <SectionReveal className="mt-12 lg:mt-16">
            <dl>
              {principles.map((principle) => (
                <div key={principle.title} className="grid gap-x-8 gap-y-1 border-t border-ink/20 py-5 md:grid-cols-2">
                  <dt className="text-[1.25rem] tracking-tight">{principle.title}</dt>
                  <dd className="text-muted">{principle.description}</dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-ink/20 pt-5 text-moss">{category}</p>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
