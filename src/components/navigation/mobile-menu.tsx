"use client";

import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import { RootIllustration } from "@/components/icons/root-illustration";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import type { LinkItem } from "@/types/content";

interface MobileMenuProps {
  brand: string;
  links: LinkItem[];
  cta: LinkItem;
  footnote: string;
}

const LABELS = { open: "Menu", close: "Close", dialog: "Site menu" };

/** A native modal dialog, so focus trapping and Escape come from the browser. */
export function MobileMenu({ brand, links, cta, footnote }: MobileMenuProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <div className="xl:hidden">
      <button type="button" onClick={() => dialog.current?.showModal()} className="flex h-11 items-center gap-2.5 rounded-full border border-white/40 px-4 sm:px-5 text-[0.975rem]">
        {LABELS.open}
        <span className="grid gap-1.5" aria-hidden="true">
          <span className="h-px w-5 bg-current" />
          <span className="h-px w-5 bg-current" />
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={LABELS.dialog}
        onClick={(event) => (event.target as HTMLElement).closest("a") && close()}
        className="menu-dialog on-dark fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-night text-white"
      >
        <div className="relative flex min-h-full flex-col gutter pt-12 pb-8">
          <RootIllustration variant="crown" className="pointer-events-none absolute inset-x-0 bottom-0 w-full text-sage/20" />
          <div className="flex items-center justify-between">
            <Logo name={brand} />
            <button type="button" onClick={close} className="h-11 rounded-full border border-white/40 px-5 text-[0.975rem]">
              {LABELS.close}
            </button>
          </div>
          <nav aria-label="Main" className="relative my-auto py-10">
            <ul>
              {links.map((link, index) => (
                <li key={link.href} style={{ "--i": index } as CSSProperties}>
                  <Link href={link.href} className="block py-1 text-[clamp(2.4rem,11vw,3.5rem)] leading-[1.12] tracking-[-0.05em]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="relative space-y-6">
            <ButtonLink href={cta.href} on="dark">{cta.label}</ButtonLink>
            <p className="text-sm text-white/70">{footnote}</p>
          </div>
        </div>
      </dialog>
    </div>
  );
}
