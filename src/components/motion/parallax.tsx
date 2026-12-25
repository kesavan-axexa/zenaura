"use client";

import type { ReactNode } from "react";
import { useMotion } from "@/hooks/use-motion";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** Drifts its content slowly inside a clipped parent as the page scrolls. */
export function Parallax({ children, className, amount = 7 }: { children: ReactNode; className?: string; amount?: number }) {
  const ref = useMotion<HTMLDivElement>((element) => {
    gsap.fromTo(
      element,
      { yPercent: -amount, scale: 1 + amount / 45 },
      { yPercent: amount, scale: 1 + amount / 45, ease: "none", scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
    );
  });

  return (
    <div ref={ref} className={cn("absolute inset-0", className)}>
      {children}
    </div>
  );
}
