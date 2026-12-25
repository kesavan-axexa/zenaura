"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";
import type { LinkItem } from "@/types/content";
import { MobileMenu } from "./mobile-menu";

interface NavbarProps {
  brand: string;
  links: LinkItem[];
  contact: LinkItem;
  cta: LinkItem;
  footnote: string;
}

export function Navbar({ brand, links, contact, cta, footnote }: NavbarProps) {
  const sentinel = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    if (!sentinel.current) return;
    const observer = new IntersectionObserver(([entry]) => setCompact(!entry.isIntersecting));
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinel} className="absolute top-0 h-16 w-px" aria-hidden="true" />
      <header
        className={cn(
          "on-dark fixed inset-x-0 z-40 text-white transition-[top,background-color,padding] duration-500 ease-calm",
          compact ? "top-0 bg-night py-3" : "top-10 py-6",
        )}
      >
        <div className="gutter grid grid-cols-[1fr_auto] items-center xl:grid-cols-[1fr_auto_1fr]">
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex gap-8 text-[0.975rem]">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="opacity-80 transition-opacity hover:opacity-100">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Logo name={brand} className="justify-self-start xl:justify-self-center" />
          <div className="hidden items-center gap-8 justify-self-end text-[0.975rem] xl:flex">
            <Link href={contact.href} className="opacity-80 transition-opacity hover:opacity-100">
              {contact.label}
            </Link>
            <Link href={cta.href} className="rounded-full border border-white/40 px-5 py-2 transition-colors hover:bg-white hover:text-ink">
              {cta.label}
            </Link>
          </div>
          <MobileMenu brand={brand} links={[...links, contact]} cta={cta} footnote={footnote} />
        </div>
      </header>
    </>
  );
}
