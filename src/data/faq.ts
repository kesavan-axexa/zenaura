import { contactDetails, prepaidNotice } from "./brand";
import type { FaqItem } from "@/types/content";

export const faqItems: FaqItem[] = [
  { id: "order", question: "How do I place an order?", answer: "Choose a product and select Enquire. Send us the form with your details and we will reply to confirm availability, the total and how to pay." },
  { id: "cod", question: "Is Cash on Delivery available?", answer: prepaidNotice.description },
  { id: "usage", question: "How should I use the products?", answer: "Each product page has simple steps. As a rule, cleanse first, follow with serum or oil, and finish with cream or balm." },
  { id: "storage", question: "How should products be stored?", answer: "Keep them closed, in a cool, dry place away from direct sunlight. Use clean, dry hands with jars." },
  { id: "contact", question: "How can I contact you?", answer: `Use the form on our contact page or write to ${contactDetails.email}. We are available ${contactDetails.hours}.` },
  { id: "delivery", question: "Where do you deliver?", answer: `We currently plan to deliver within ${contactDetails.region}. Share your pin code when you enquire and we will confirm before you pay.` },
  { id: "suitability", question: "Are the products suitable for my skin or hair type?", answer: "Everyone’s skin and hair are different. Check the ingredient list and try a small patch first. If you have a skin condition or allergy, speak to a doctor before using something new." },
];
