import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowGlyph } from "@/components/icons/glyphs";
import { HeroJar } from "@/components/three/hero-jar";
import { ButtonLink } from "@/components/ui/button";
import type { HeroContent } from "@/types/content";
import { HeroMotion } from "./hero-motion";

/** `aside` holds the product slider: inside the scene on desktop, below it on small screens. */
export function HeroSection({ brand, aside, ...hero }: HeroContent & { brand: string; aside?: ReactNode }) {
  return (
    <HeroMotion>
      <section className="frame hero-frame on-dark bg-night text-white">
        <div data-hero="backdrop" className="absolute -inset-x-[3%] -top-[4%] bottom-0">
          <Image src={hero.backdrop} alt="" fill preload sizes="100vw" className="object-cover" />
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 top-[18%] h-1/2 animate-mist bg-[radial-gradient(ellipse_at_35%_50%,rgb(196_222_184/0.16),transparent_60%),radial-gradient(ellipse_at_75%_40%,rgb(228_231_220/0.13),transparent_55%)]" />
        <div className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-night/80 to-transparent" />

        <div className="hero-stage">
          <h1 aria-label={hero.title} className="hero-title absolute left-1/2 w-[100cqw] -translate-x-1/2 px-2 text-center uppercase">
            {hero.title.split(" ").map((word, index) => (
              <span key={index} className="inline-block overflow-clip [overflow-clip-margin:0.12em]">
                <span data-hero="word" className="inline-block">{word}</span>
                {index < hero.title.split(" ").length - 1 && <span className="inline-block w-[0.23em]" />}
              </span>
            ))}
          </h1>
          <div data-hero="scene" className="absolute inset-0">
            <HeroJar packaging={hero.jar} brand={brand} poster={hero.jarPoster} />
            <Image src={hero.scenery} alt="" fill preload sizes="(min-width: 1024px) 100vw, 240vw" className="pointer-events-none" />
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-[46%] bg-linear-to-t from-night from-25% to-transparent lg:h-2/5 lg:from-0%" />
        <div className="gutter absolute inset-x-0 bottom-0 pb-7 lg:pb-14">
          <div data-hero="copy" className="max-w-[23rem]">
            <p className="leading-normal lg:text-[1.125rem]">{hero.description}</p>
            <ButtonLink href={hero.primaryCta.href} on="dark" className="mt-5 lg:mt-8">{hero.primaryCta.label}</ButtonLink>
          </div>
          <a data-hero="copy" href={hero.scrollCta.href} className="mt-12 hidden w-fit items-center gap-3 lg:flex [@media(max-height:46rem)]:hidden">
            <span className="link-line">{hero.scrollCta.label}</span>
            <ArrowGlyph direction="down" />
          </a>
        </div>
      </section>
      {aside && <div data-hero="copy" className="relative mx-5 mt-5 lg:absolute lg:right-[clamp(2.5rem,5.2vw,5rem)] lg:bottom-14 lg:m-0 lg:w-[min(24.5rem,27vw)]">{aside}</div>}
    </HeroMotion>
  );
}
