import { contactDetails, prepaidNotice } from "./brand";
import type { LegalDocument } from "@/types/content";

/** DRAFTS: have both documents reviewed and completed before launch. */
export const privacyPolicy: LegalDocument = {
  title: "Privacy policy",
  description: "How we handle the details you share with us. This is a draft and will be finalised before launch.",
  sections: [
    { heading: "What we collect", body: "When you send an enquiry, we ask for your name, email address and message. Your phone number, subject and product choice are optional." },
    { heading: "How we use it", body: "We use these details to reply to you and to help with your enquiry or order." },
    { heading: "Your choices", body: `To see, correct or delete the details you have shared, write to ${contactDetails.email}.` },
  ],
};

export const termsOfUse: LegalDocument = {
  title: "Terms",
  description: "The basics of using this website and ordering from us. This is a draft and will be finalised before launch.",
  sections: [
    { heading: "Orders and payment", body: prepaidNotice.description },
    { heading: "Product information", body: "Our products are for cosmetic use only and are not intended to diagnose, treat or cure any condition. Always read the label and try a small patch first." },
    { heading: "Prices and availability", body: "Prices and availability can change. We confirm both before you pay." },
  ],
};
