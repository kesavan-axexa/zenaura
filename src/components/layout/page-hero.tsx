import Image from "next/image";
import type { ReactNode } from "react";
import type { ImageAsset } from "@/types/content";

interface PageHeroProps {
  title: string;
  description?: string;
  image: ImageAsset;
  children?: ReactNode;
}

/** Shorter dark opening scene for inner pages. */
export function PageHero({ title, description, image, children }: PageHeroProps) {
  return (
    <section className="frame on-dark flex min-h-[27rem] flex-col justify-end bg-night text-white lg:min-h-[34rem]">
      <Image src={image.src} alt={image.alt} fill preload sizes="100vw" className="object-cover opacity-55" />
      <div className="absolute inset-0 bg-linear-to-t from-night via-night/40 to-night/50" />
      <div className="gutter relative pt-36 pb-12 lg:pb-16">
        <h1 className="max-w-[14ch] text-[clamp(3.2rem,9vw,9rem)] leading-[0.9] tracking-[-0.06em]">{title}</h1>
        {description && <p className="mt-6 max-w-[42ch] text-lead text-white/85">{description}</p>}
        {children}
      </div>
    </section>
  );
}
