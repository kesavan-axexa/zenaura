import type { LinkItem } from "@/types/content";

export const mainNavigation: LinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Products", href: "/products" },
  { label: "Ritual", href: "/#ritual" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Reviews", href: "/#reviews" },
];

export const contactLink: LinkItem = { label: "Contact", href: "/contact" };
export const navigationCta: LinkItem = { label: "Shop", href: "/products" };

export const legalNavigation: LinkItem[] = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];
