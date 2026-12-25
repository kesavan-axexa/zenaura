import Image from "next/image";
import { Icon } from "@/components/icons/icon";
import { RootIllustration } from "@/components/icons/root-illustration";
import { GrowOnScroll } from "@/components/motion/grow-on-scroll";
import { Parallax } from "@/components/motion/parallax";
import { SectionReveal } from "@/components/motion/section-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import type { RootStoryContent } from "@/types/content";

/** Five stages along one growing root: sideways on desktop, downwards on mobile. */
export function RootStory({ title, description, image, stages }: RootStoryContent) {
  return (
    <section className="frame on-dark bg-night text-white">
      <Parallax>
        <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover opacity-90" />
      </Parallax>
      <div className="absolute inset-0 bg-linear-to-b from-night/75 via-night/25 to-night/70" />
      <div className="gutter section-space relative">
        <SectionReveal>
          <SectionHeading title={title} description={description} split />
        </SectionReveal>
        <div className="relative mt-16 lg:mt-32">
          <GrowOnScroll axis="x" className="hidden lg:block">
            <RootIllustration variant="horizontal" className="w-full text-sage" />
          </GrowOnScroll>
          <GrowOnScroll axis="y" className="absolute inset-y-0 left-0 w-14 lg:hidden">
            <RootIllustration variant="vertical" stretch className="size-full text-sage" />
          </GrowOnScroll>
          <ol className="grid gap-14 pl-20 lg:mt-8 lg:grid-cols-5 lg:gap-6 lg:pl-0">
            {stages.map((stage, index) => (
              <li key={stage.title} className={cn("lg:px-2", index % 2 === 1 && "lg:mt-16")}>
                <SectionReveal>
                  <Icon name={stage.icon} className="size-14 text-sage" />
                  <h3 className="mt-5 text-title">{stage.title}</h3>
                  <p className="mt-2 max-w-[26ch] text-white/80">{stage.description}</p>
                </SectionReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
