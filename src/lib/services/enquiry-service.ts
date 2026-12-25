import type { ContactFormData, EnquiryResult } from "@/types/forms";

const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT;

/**
 * Posts the enquiry as JSON to NEXT_PUBLIC_ENQUIRY_ENDPOINT. Until that is set
 * it reports "not-configured", so the form never claims a message was sent.
 */
export async function submitEnquiry(data: ContactFormData): Promise<EnquiryResult> {
  if (!endpoint) return { status: "not-configured" };
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return { status: response.ok ? "sent" : "failed" };
  } catch {
    return { status: "failed" };
  }
}
