import type { IconName } from "@/components/icons/icon";
import type { Packaging } from "@/types/product";

export interface LinkItem {
  label: string;
  href: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface HeroContent {
  title: string;
  description: string;
  primaryCta: LinkItem;
  scrollCta: LinkItem;
  backdrop: string;
  scenery: string;
  jarPoster: ImageAsset;
  jar: Packaging;
}

export interface ValueItem {
  title: string;
  description: string;
  icon: IconName;
}

export interface BrandStoryContent {
  title: string;
  lead: string;
  paragraphs: string[];
  values: ValueItem[];
}

export interface RootStoryContent {
  title: string;
  description: string;
  image: ImageAsset;
  stages: ValueItem[];
}

export interface ProductSectionContent {
  title: string;
  description: string;
}

export interface NoticeContent {
  title: string;
  description: string;
}

export interface WhyUsContent {
  title: string;
  description: string;
  items: ValueItem[];
}

export interface Ingredient {
  name: string;
  botanicalName?: string;
  description: string;
  benefit?: string;
  image: string;
}

export interface IngredientSectionContent {
  title: string;
  description: string;
}

export interface RitualStep {
  title: string;
  description: string;
  moment: string;
}

export interface RitualContent {
  title: string;
  description: string;
  image: ImageAsset;
  steps: RitualStep[];
}

export interface AboutContent {
  title: string;
  lead: string;
  paragraphs: string[];
  principles: { title: string; description: string }[];
  image: ImageAsset;
  detailImage: ImageAsset;
}

export interface SectionIntro {
  title: string;
  description?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LegalDocument {
  title: string;
  description: string;
  sections: { heading: string; body: string }[];
}
