import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { SectionReveal } from "@/components/motion/section-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { SectionIntro } from "@/types/content";
import type { GalleryImage } from "@/types/gallery";

export function GallerySection({ title, description, images }: SectionIntro & { images: GalleryImage[] }) {
  return (
    <section id="gallery">
      <SectionReveal className="gutter mb-12 lg:mb-16">
        <SectionHeading title={title} description={description} split />
      </SectionReveal>
      <div className="px-[clamp(0.5rem,1vw,0.875rem)]">
        <GalleryGrid images={images} />
      </div>
    </section>
  );
}
