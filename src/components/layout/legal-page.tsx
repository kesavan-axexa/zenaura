import type { ImageAsset, LegalDocument } from "@/types/content";
import { PageHero } from "./page-hero";

export function LegalPage({ title, description, sections, image }: LegalDocument & { image: ImageAsset }) {
  return (
    <>
      <PageHero title={title} description={description} image={image} />
      <div className="gutter section-space">
        {sections.map((section) => (
          <section key={section.heading} className="grid gap-x-20 gap-y-2 border-t border-ink/20 py-8 lg:grid-cols-[1fr_1.5fr]">
            <h2 className="text-title">{section.heading}</h2>
            <p className="max-w-[64ch] text-muted">{section.body}</p>
          </section>
        ))}
      </div>
    </>
  );
}
