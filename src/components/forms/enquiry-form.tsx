"use client";

import { useSearchParams } from "next/navigation";
import type { ComponentProps } from "react";
import { submitEnquiry } from "@/lib/services/enquiry-service";
import { ContactForm } from "./contact-form";

/** Connects the form to the enquiry service and to ?product= links from product pages. */
export function EnquiryForm(props: Omit<ComponentProps<typeof ContactForm>, "onSubmit" | "defaultProductId">) {
  const productId = useSearchParams().get("product") ?? undefined;
  return <ContactForm {...props} defaultProductId={productId} onSubmit={submitEnquiry} />;
}
