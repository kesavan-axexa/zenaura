export type GalleryShape = "tall" | "wide" | "square" | "large";

export interface GalleryImage {
  src: string;
  alt: string;
  category?: string;
  shape?: GalleryShape;
}
