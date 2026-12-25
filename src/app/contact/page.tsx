import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { PageHero } from "@/components/layout/page-hero";
import { PrepaidNotice } from "@/components/products/prepaid-notice";
import { siteConfig } from "@/config/site";
import { contactDetails, prepaidNotice, socialLinks } from "@/data/brand";
import { contactPageContent } from "@/data/interface";
import { productRepository } from "@/lib/services/product-repository";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteConfig.name} about skin care, hair care and personal care products, orders and enquiries.`,
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const { title, description, image, detailsTitle, form } = contactPageContent;
  const products = (await productRepository.getProducts()).map(({ id, name }) => ({ id, name }));
  return (
    <>
      <PageHero title={title} description={description} image={image} />
      <div className="gutter section-space grid gap-20 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
        <Suspense>
          <EnquiryForm text={form} products={products} fallbackEmail={contactDetails.email} />
        </Suspense>
        <section>
          <h2 className="text-title">{detailsTitle}</h2>
          <ul className="mt-6 space-y-2 text-[1.125rem]">
            <li><a href={`mailto:${contactDetails.email}`} className="link-line">{contactDetails.email}</a></li>
            <li><a href={`tel:${contactDetails.phone.replace(/\s/g, "")}`} className="link-line">{contactDetails.phone}</a></li>
          </ul>
          <p className="mt-6 text-muted">{contactDetails.hours}<br />{siteConfig.name}, {siteConfig.category}<br />{contactDetails.region}</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {socialLinks.map((link) => (
              <li key={link.network}><a href={link.href} target="_blank" rel="noreferrer" className="link-line">{link.label}</a></li>
            ))}
          </ul>
          <PrepaidNotice {...prepaidNotice} stacked className="mt-10" />
        </section>
      </div>
    </>
  );
}
