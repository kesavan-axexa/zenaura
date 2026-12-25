import type { Metadata } from "next";
import { ProductSlider } from "@/components/products/product-slider";
import { AboutSection } from "@/components/sections/about-section";
import { BrandStory } from "@/components/sections/brand-story";
import { FaqSection } from "@/components/sections/faq-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { HeroSection } from "@/components/sections/hero-section";
import { IngredientSection } from "@/components/sections/ingredient-section";
import { ProductSection } from "@/components/sections/product-section";
import { RitualSteps } from "@/components/sections/ritual-steps";
import { RootStory } from "@/components/sections/root-story";
import { TestimonialSection } from "@/components/sections/testimonial-section";
import { WhyUs } from "@/components/sections/why-us";
import { siteConfig } from "@/config/site";
import { prepaidNotice } from "@/data/brand";
import { faqItems } from "@/data/faq";
import { galleryImages } from "@/data/gallery";
import {
  aboutContent,
  brandStoryContent,
  faqSectionContent,
  gallerySectionContent,
  heroContent,
  ingredientSectionContent,
  productSectionContent,
  rootStoryContent,
  testimonialSectionContent,
  whyUsContent,
} from "@/data/home";
import { ingredients } from "@/data/ingredients";
import { interfaceText } from "@/data/interface";
import { ritualContent } from "@/data/rituals";
import { testimonials } from "@/data/testimonials";
import { productRepository } from "@/lib/services/product-repository";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const HOME_PRODUCT_COUNT = 5;

export default async function HomePage() {
  const products = await productRepository.getProducts();
  const homeProducts = products.toSorted((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false)).slice(0, HOME_PRODUCT_COUNT);
  const slides = products.map(({ id, name, slug, image, category }) => ({ id, name, slug, image, category }));

  return (
    <>
      <HeroSection {...heroContent} brand={siteConfig.name} aside={<ProductSlider products={slides} linkLabel={interfaceText.discoverProduct} labels={interfaceText.productSlider} />} />
      <BrandStory {...brandStoryContent} />
      <RootStory {...rootStoryContent} />
      <ProductSection {...productSectionContent} products={homeProducts} cardCta={interfaceText.discoverProduct} viewAll={{ label: interfaceText.viewAllProducts, href: "/products" }} notice={prepaidNotice} />
      <WhyUs {...whyUsContent} />
      <IngredientSection {...ingredientSectionContent} ingredients={ingredients} />
      <RitualSteps {...ritualContent} />
      <AboutSection {...aboutContent} category={siteConfig.category} />
      <GallerySection {...gallerySectionContent} images={galleryImages} />
      <TestimonialSection {...testimonialSectionContent} testimonials={testimonials} sampleLabel={interfaceText.sampleReview} labels={interfaceText.reviewSlider} />
      <FaqSection {...faqSectionContent} items={faqItems} />
    </>
  );
}
