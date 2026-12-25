import type { LinkItem, NoticeContent } from "@/types/content";
import type { SocialNetwork } from "@/components/icons/social-icon";

/**
 * PLACEHOLDERS: the email, phone, hours and social links below are not real.
 * Replace them before launch.
 */
export const contactDetails = {
  email: "hello@zenaura.example",
  phone: "+91 00000 00000",
  hours: "Monday to Saturday, 10am to 6pm",
  region: "India",
};

export const socialLinks: (LinkItem & { network: SocialNetwork })[] = [
  { network: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
  { network: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
  { network: "youtube", label: "YouTube", href: "https://www.youtube.com/" },
];

export const announcement = ["Prepaid orders only", "Crafted with care", "Beauty, Cosmetics & Personal Care"];

export const prepaidNotice: NoticeContent = {
  title: "Simple & secure ordering",
  description:
    "To keep our ordering process simple and secure, all orders are prepaid. Cash on Delivery is currently unavailable.",
};

export const footerContent = {
  statement: "Beauty that begins at the roots and becomes a ritual.",
  navigationTitle: "Explore",
  productsTitle: "Products",
  contactTitle: "Contact",
};
