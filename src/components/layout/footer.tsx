import Link from "next/link";
import type { ReactNode } from "react";
import { RootIllustration } from "@/components/icons/root-illustration";
import { SocialIcon, type SocialNetwork } from "@/components/icons/social-icon";
import { GrowOnScroll } from "@/components/motion/grow-on-scroll";
import { Logo } from "@/components/ui/logo";
import type { LinkItem, NoticeContent } from "@/types/content";

interface FooterProps {
  brand: string;
  category: string;
  statement: string;
  columns: { title: string; links: LinkItem[] }[];
  contact: { title: string; email: string; phone: string; hours: string };
  social: (LinkItem & { network: SocialNetwork })[];
  notice: NoticeContent;
  legal: LinkItem[];
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 text-white/60">{title}</h2>
      {children}
    </div>
  );
}

export function Footer({ brand, category, statement, columns, contact, social, notice, legal }: FooterProps) {
  return (
    <footer className="frame on-dark mb-3 bg-night text-white">
      <GrowOnScroll axis="y" className="pointer-events-none absolute inset-x-0 top-0">
        <RootIllustration variant="crown" className="w-full text-sage/15 max-md:w-[200%] max-md:-translate-x-1/4" />
      </GrowOnScroll>
      <div className="gutter relative pt-20 lg:pt-32">
        <p className="max-w-[16ch] text-display">{statement}</p>
        <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-28 lg:grid-cols-[1.5fr_1fr_1.3fr_1.4fr]">
          <div className="max-w-xs">
            <Logo name={brand} />
            <p className="mt-4 text-white/75">{category}</p>
            <ul className="mt-6 flex gap-2">
              {social.map((item) => (
                <li key={item.network}>
                  <a href={item.href} target="_blank" rel="noreferrer" aria-label={item.label} className="grid size-11 place-items-center rounded-full border border-white/30 transition-colors hover:bg-white hover:text-ink">
                    <SocialIcon network={item.network} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {columns.map((column) => (
            <Column key={column.title} title={column.title}>
              <ul className="space-y-1.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-block py-0.5 decoration-1 underline-offset-4 hover:underline">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </Column>
          ))}
          <Column title={contact.title}>
            <ul className="space-y-1.5">
              <li><a href={`mailto:${contact.email}`} className="inline-block py-0.5 decoration-1 underline-offset-4 hover:underline">{contact.email}</a></li>
              <li><a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="inline-block py-0.5 decoration-1 underline-offset-4 hover:underline">{contact.phone}</a></li>
              <li className="py-0.5 text-white/75">{contact.hours}</li>
            </ul>
          </Column>
        </div>
        <div className="mt-16 flex flex-col gap-6 border-t border-white/20 py-8 text-[0.9rem] text-white/75 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[58ch]">
            <strong className="block font-medium text-white">{notice.title}</strong>
            {notice.description}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((link) => (
              <li key={link.href}><Link href={link.href} className="link-line">{link.label}</Link></li>
            ))}
            <li>© {new Date().getFullYear()} {brand}</li>
          </ul>
        </div>
      </div>
      <p aria-hidden="true" className="relative -mb-[4.2vw] bg-linear-to-b from-sage/50 to-sage/0 bg-clip-text text-center text-[23.5vw] leading-[0.8] tracking-[-0.07em] text-transparent uppercase select-none">
        {brand}
      </p>
    </footer>
  );
}
