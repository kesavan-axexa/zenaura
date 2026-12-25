import { SectionReveal } from "@/components/motion/section-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { FaqItem, SectionIntro } from "@/types/content";

/** Native disclosure elements: keyboard and screen reader support without JavaScript. */
export function FaqSection({ title, description, items }: SectionIntro & { items: FaqItem[] }) {
  return (
    <section id="faq" className="gutter section-space grid gap-12 border-t border-ink/15 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
      <SectionReveal>
        <SectionHeading title={title} description={description} />
      </SectionReveal>
      <div>
        {items.map((item) => (
          <details key={item.id} name="faq" className="faq-item group border-b border-ink/20 first:border-t">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 lg:py-6">
              <h3 className="text-[1.2rem] leading-snug tracking-tight lg:text-[1.4rem]">{item.question}</h3>
              <span aria-hidden="true" className="relative grid size-10 shrink-0 place-items-center rounded-full border border-ink/25 transition-colors group-open:bg-forest group-open:text-white">
                <span className="absolute h-px w-3.5 bg-current" />
                <span className="absolute h-3.5 w-px bg-current transition-transform duration-500 ease-calm group-open:rotate-90" />
              </span>
            </summary>
            <p className="max-w-[62ch] pr-14 pb-7 text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
