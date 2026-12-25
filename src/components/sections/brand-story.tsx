import { Icon } from "@/components/icons/icon";
import { SectionReveal } from "@/components/motion/section-reveal";
import type { BrandStoryContent } from "@/types/content";

export function BrandStory({ title, lead, paragraphs, values }: BrandStoryContent) {
  return (
    <section id="philosophy" className="gutter section-space">
      <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <SectionReveal>
          <h2 className="max-w-[11ch] text-[clamp(3rem,8.4vw,8.5rem)] leading-[0.93] tracking-[-0.06em]">{title}</h2>
        </SectionReveal>
        <SectionReveal className="self-end">
          <p className="text-lead">{lead}</p>
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 max-w-[56ch] text-muted">{paragraph}</p>
          ))}
        </SectionReveal>
      </div>
      <SectionReveal effect="stagger" className="mt-20 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-32 lg:grid-cols-4">
        {values.map((value) => (
          <div key={value.title} className="border-t border-ink/20 pt-6">
            <Icon name={value.icon} className="size-12 text-moss" />
            <h3 className="mt-6 text-[1.25rem] tracking-tight lg:mt-10">{value.title}</h3>
            <p className="mt-1.5 max-w-[30ch] text-muted">{value.description}</p>
          </div>
        ))}
      </SectionReveal>
    </section>
  );
}
