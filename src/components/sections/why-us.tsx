import { Icon } from "@/components/icons/icon";
import { SectionReveal } from "@/components/motion/section-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { WhyUsContent } from "@/types/content";

export function WhyUs({ title, description, items }: WhyUsContent) {
  return (
    <section id="why-us" className="frame bg-sage text-forest">
      <div className="gutter section-space grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionReveal>
            <SectionHeading title={title} description={description} />
          </SectionReveal>
        </div>
        <ul>
          {items.map((item) => (
            <li key={item.title} className="border-t border-forest/25 last:border-b">
              <SectionReveal className="grid grid-cols-[3.5rem_1fr] items-center gap-5 py-7 lg:grid-cols-[5rem_1fr_1.1fr] lg:gap-8 lg:py-9">
                <Icon name={item.icon} className="size-14 max-lg:row-span-2 lg:size-16" />
                <h3 className="text-title max-lg:self-end">{item.title}</h3>
                <p className="max-w-[34ch] max-lg:-mt-3 max-lg:self-start">{item.description}</p>
              </SectionReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
