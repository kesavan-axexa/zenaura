/** Site-wide settings. Set NEXT_PUBLIC_SITE_URL to the live domain before launch. */
export const siteConfig = {
  name: "Zenaura",
  tagline: "Rooted in Ritual",
  category: "Beauty, Cosmetics & Personal Care",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title: "Rooted in Ritual | Skin, Hair & Personal Care",
  description:
    "Zenaura makes botanical beauty, cosmetics and personal care for skin and hair. Natural ingredients, thoughtful formulas and a simple daily ritual.",
  locale: "en_IN",
  currency: "INR",
} as const;
