import { siteConfig } from "@/config/site";

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: siteConfig.currency,
  maximumFractionDigits: 0,
});

export function formatPrice(price?: number) {
  return price === undefined ? "Price on enquiry" : priceFormatter.format(price);
}

export function padNumber(value: number) {
  return String(value).padStart(2, "0");
}
