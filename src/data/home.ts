import type {
  AboutContent,
  BrandStoryContent,
  HeroContent,
  IngredientSectionContent,
  ProductSectionContent,
  RootStoryContent,
  SectionIntro,
  WhyUsContent,
} from "@/types/content";

export const heroContent: HeroContent = {
  title: "Rooted in Ritual",
  description: "Not just skincare. A daily ritual for skin, hair and self-care, drawn from nature and made for every day.",
  primaryCta: { label: "Explore the ritual", href: "/products" },
  scrollCta: { label: "Scroll down", href: "#philosophy" },
  backdrop: "/images/hero/forest.webp",
  scenery: "/images/hero/scenery.webp",
  jarPoster: { src: "/images/hero/jar.webp", alt: "Zenaura face cream in a green jar, resting on moss among tree roots" },
  jar: { kind: "jar", label: "Face cream", bodyColor: "#5a7350", lidColor: "#1a2d27" },
};

export const brandStoryContent: BrandStoryContent = {
  title: "More than a product. A ritual.",
  lead: "Good care is rarely dramatic. It is the same few minutes, morning and night, given to yourself on purpose.",
  paragraphs: [
    "Zenaura makes skin and hair care for those minutes. We begin with botanicals people have trusted for generations, choose them carefully, and blend them into textures that suit the way you live now.",
    "Nothing here asks you to overhaul your routine. It asks you to return to it.",
  ],
  values: [
    { title: "Rooted in nature", description: "Plants come first in every formula we develop.", icon: "root" },
    { title: "Made for daily rituals", description: "Gentle textures you will want to use again tomorrow.", icon: "cycle" },
    { title: "Thoughtful formulation", description: "Each ingredient has a clear reason to be there.", icon: "drop" },
    { title: "Personal care, simplified", description: "A small range that covers skin, hair and body.", icon: "leaf" },
  ],
};

export const rootStoryContent: RootStoryContent = {
  title: "It starts at the roots.",
  description: "What reaches your skin has a long way to travel. We follow it from the ground up.",
  image: { src: "/images/scenes/leaves.webp", alt: "" },
  stages: [
    { title: "Roots", description: "Traditional plant knowledge is where every idea begins.", icon: "root" },
    { title: "Ingredients", description: "We select botanicals for their feel, scent and character.", icon: "leaf" },
    { title: "Formulation", description: "Old knowledge meets modern, balanced blending.", icon: "drop" },
    { title: "Ritual", description: "A few unhurried minutes, repeated each day.", icon: "cycle" },
    { title: "You", description: "Care that settles in and becomes your own.", icon: "bloom" },
  ],
};

export const productSectionContent: ProductSectionContent = {
  title: "Find your ritual",
  description: "Six essentials for skin, hair and body. Start with one, and let the rest follow.",
};

export const whyUsContent: WhyUsContent = {
  title: "Made slowly, for everyday use",
  description: "What we hold on to each time we make something new.",
  items: [
    { title: "Rooted ingredients", description: "Familiar botanicals, named plainly on every product.", icon: "root" },
    { title: "Thoughtful formulation", description: "Short, considered recipes with no filler for show.", icon: "drop" },
    { title: "Everyday ritual", description: "Designed for the routine you keep, not the one you plan.", icon: "cycle" },
    { title: "Personal care", description: "Skin, hair and body looked after by one small range.", icon: "hand" },
    { title: "Carefully crafted", description: "Attention to texture, scent and how the pack feels to hold.", icon: "mortar" },
    { title: "Modern beauty", description: "Traditional roots with a clean, current finish.", icon: "bloom" },
  ],
};

export const ingredientSectionContent: IngredientSectionContent = {
  title: "From nature, into your ritual",
  description: "Four plants you will meet often across the range.",
};

export const aboutContent: AboutContent = {
  title: "Rooted in purpose",
  lead: "Zenaura began with a simple belief: the care that lasts is the care you come back to.",
  paragraphs: [
    "Many of us first learned about beauty at home. Oil warmed between two palms. A paste mixed in a small bowl. Those moments were never about perfection. They were about being looked after.",
    "We are a beauty, cosmetics and personal care brand built on that memory. We take plants with a long history of use, prepare them with patience, and shape them into products that fit a modern shelf and a busy morning.",
  ],
  principles: [
    { title: "We respect the source", description: "Nature sets the pace, so we choose ingredients with care." },
    { title: "We prepare with patience", description: "Texture, scent and balance are refined before anything is finished." },
    { title: "We speak plainly", description: "No miracle claims. We tell you what is inside and how to use it." },
  ],
  image: { src: "/images/scenes/misty-forest.webp", alt: "Mist settling over a dense green forest valley" },
  detailImage: { src: "/images/gallery/serum-on-skin.webp", alt: "A drop of golden serum placed on the back of a hand" },
};

export const gallerySectionContent: SectionIntro = {
  title: "A glimpse into the ritual",
  description: "The places, plants and textures that shape what we make.",
};

export const testimonialSectionContent: SectionIntro = { title: "Loved as a ritual" };

export const faqSectionContent: SectionIntro = {
  title: "Good to know",
  description: "Ordering, delivery and getting the most from your products.",
};
