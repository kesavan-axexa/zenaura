import type { Testimonial } from "@/types/testimonial";

/**
 * SAMPLE COPY ONLY. These are not customers. Replace every entry with a real,
 * permitted review and remove `isSample` before launch.
 */
export const testimonials: Testimonial[] = [
  {
    id: "sample-1",
    name: "Customer name",
    location: "City",
    rating: 5,
    quote: "A customer’s words about the face cream and how it fits into their morning will sit here.",
    product: "Root Veil Face Cream",
    isSample: true,
  },
  {
    id: "sample-2",
    name: "Customer name",
    location: "City",
    rating: 5,
    quote: "Use this space for a short, honest note about the hair oil and the ritual around it.",
    product: "Deep Root Hair Oil",
    isSample: true,
  },
  {
    id: "sample-3",
    name: "Customer name",
    location: "City",
    rating: 5,
    quote: "One or two sentences work best. Let the customer describe the texture, the scent and the habit.",
    product: "Still Water Face Serum",
    isSample: true,
  },
];
