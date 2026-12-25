import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowGlyph } from "@/components/icons/glyphs";
import { cn } from "@/lib/utils";

const tones = {
  dark: { pill: "border border-white/25 bg-white/15 text-white group-hover:bg-white/25", circle: "bg-white text-ink" },
  light: { pill: "bg-forest text-white group-hover:bg-pine", circle: "bg-forest text-sage group-hover:bg-pine" },
};

interface FaceProps {
  children: ReactNode;
  /** The background it sits on. */
  on?: keyof typeof tones;
}

/** The pill and arrow circle sit side by side, and part slightly on hover. */
function ButtonFace({ children, on = "light" }: FaceProps) {
  const tone = tones[on];
  return (
    <>
      <span className={cn("flex h-14 items-center rounded-full px-8 text-[1.0625rem] tracking-tight transition-colors duration-300", tone.pill)}>{children}</span>
      <span className={cn("grid size-14 shrink-0 place-items-center rounded-full transition duration-500 ease-calm group-hover:translate-x-1", tone.circle)}>
        <ArrowGlyph direction="up-right" className="size-5 transition-transform duration-500 ease-calm group-hover:rotate-45" />
      </span>
    </>
  );
}

const base = "group inline-flex max-w-full items-center rounded-full disabled:opacity-60";

export function ButtonLink({ href, className, ...face }: FaceProps & { href: string; className?: string }) {
  return (
    <Link href={href} className={cn(base, className)}>
      <ButtonFace {...face} />
    </Link>
  );
}

export function Button({ className, children, on, ...props }: FaceProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, className)} {...props}>
      <ButtonFace on={on}>{children}</ButtonFace>
    </button>
  );
}
