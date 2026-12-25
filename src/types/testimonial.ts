export interface Testimonial {
  id: string;
  name: string;
  location?: string;
  avatar?: string;
  rating: number;
  quote: string;
  product?: string;
  /** Sample copy. The site labels it as such so it is never taken for a real review. */
  isSample?: boolean;
}
