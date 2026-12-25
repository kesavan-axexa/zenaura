import Link from "next/link";
import { RootMark } from "@/components/icons/glyphs";
import { cn } from "@/lib/utils";

/** Temporary logo. Replace the mark and wordmark here when the real one is ready. */
export function Logo({ name, className }: { name: string; className?: string }) {
  return (
    <Link href="/" aria-label={`${name}, home`} className={cn("inline-flex items-center gap-2", className)}>
      <RootMark className="size-8" />
      <span className="text-[1.25rem] sm:text-[1.45rem] leading-none font-light tracking-[0.14em] uppercase">{name}</span>
    </Link>
  );
}
