export type PackagingKind = "jar" | "low-jar" | "pump" | "dropper" | "bottle";

export type ProductCategory = "Skin care" | "Hair care" | "Body care";

export type Availability = "available" | "coming-soon" | "out-of-stock";

/** Describes the 3D pack on the product page. Leave out to show the photo instead. */
export interface Packaging {
  kind: PackagingKind;
  label: string;
  bodyColor: string;
  lidColor: string;
  labelColor?: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  /** One line, used on cards. */
  description: string;
  /** Longer copy, used on the product page. */
  story?: string;
  size?: string;
  /** Whole rupees. Leave out to show "Price on enquiry". */
  price?: number;
  image: string;
  packaging?: Packaging;
  gallery?: ProductImage[];
  badge?: string;
  /** Only set these from real, verified reviews. */
  rating?: number;
  reviewCount?: number;
  benefits?: string[];
  ingredients?: string[];
  usage?: string[];
  availability: Availability;
  published: boolean;
  featured?: boolean;
  href?: string;
}
