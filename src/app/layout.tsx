import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import type { ReactNode } from "react";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/navigation/navbar";
import { siteConfig } from "@/config/site";
import { announcement, contactDetails, footerContent, prepaidNotice, socialLinks } from "@/data/brand";
import { interfaceText } from "@/data/interface";
import { contactLink, legalNavigation, mainNavigation, navigationCta } from "@/data/navigation";
import { productRepository } from "@/lib/services/product-repository";
import "./globals.css";

const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: { type: "website", siteName: siteConfig.name, locale: siteConfig.locale, title: siteConfig.title, description: siteConfig.description },
  twitter: { card: "summary_large_image", title: siteConfig.title, description: siteConfig.description },
};

export const viewport: Viewport = { themeColor: "#f4f3ec" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const products = await productRepository.getProducts();
  return (
    <html lang="en" className={interTight.variable} data-scroll-behavior="smooth">
      <body className="antialiased">
        <a href="#main" className="sr-only z-50 rounded-full bg-forest px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          {interfaceText.skipLink}
        </a>
        <AnnouncementBar messages={announcement} />
        <Navbar brand={siteConfig.name} links={mainNavigation} contact={contactLink} cta={navigationCta} footnote={prepaidNotice.description} />
        <main id="main">{children}</main>
        <Footer
          brand={siteConfig.name}
          category={siteConfig.category}
          statement={footerContent.statement}
          columns={[
            { title: footerContent.navigationTitle, links: [...mainNavigation, contactLink] },
            { title: footerContent.productsTitle, links: products.map((product) => ({ label: product.name, href: `/products/${product.slug}` })) },
          ]}
          contact={{ title: footerContent.contactTitle, ...contactDetails }}
          social={socialLinks}
          notice={prepaidNotice}
          legal={legalNavigation}
        />
      </body>
    </html>
  );
}
