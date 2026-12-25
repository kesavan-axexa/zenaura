"use client";

import type { ReactNode } from "react";
import { useMotion } from "@/hooks/use-motion";
import { gsap } from "@/lib/gsap";

/** Uncovers a drawing along one axis in step with the scroll, so roots appear to grow. */
export function GrowOnScroll({ children, className, axis }: { children: ReactNode; className?: string; axis: "x" | "y" }) {
  const ref = useMotion<HTMLDivElement>((element) => {
    const hidden = axis === "x" ? "inset(-20% 100% -20% 0%)" : "inset(0% -40% 100% -40%)";
    const shown = axis === "x" ? "inset(-20% 0% -20% 0%)" : "inset(0% -40% 0% -40%)";
    gsap.fromTo(element, { clipPath: hidden }, { clipPath: shown, ease: "none", scrollTrigger: { trigger: element, start: "top 78%", end: axis === "x" ? "top 25%" : "bottom 60%", scrub: 0.8 } });
  });

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {children}
    </div>
  );
}
