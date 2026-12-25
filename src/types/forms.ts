export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  productId?: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export type EnquiryResult =
  | { status: "sent" }
  /** No endpoint is set up yet, so nothing was sent. */
  | { status: "not-configured" }
  | { status: "failed" };
