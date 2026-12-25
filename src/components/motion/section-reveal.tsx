"use client";

import type { ReactNode } from "react";
import { useMotion } from "@/hooks/use-motion";
import { gsap } from "@/lib/gsap";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  /** "rise" for text, "image" uncovers a picture, "stagger" brings children in one by one. */
  effect?: "rise" | "image" | "stagger";
}

/** Content is visible in the HTML and only hidden here when it is still below the fold. */
export function SectionReveal({ children, className, effect = "rise" }: SectionRevealProps) {
  const ref = useMotion<HTMLDivElement>((element) => {
    if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    const scrollTrigger = { trigger: element, start: "top 84%", once: true };
    if (effect === "image") {
      gsap.from(element, { clipPath: "inset(18% 0% 0% 0% round 14px)", autoAlpha: 0, duration: 1.4, ease: "power3.out", scrollTrigger });
      return;
    }
    const targets = effect === "stagger" ? Array.from(element.children) : element;
    gsap.from(targets, { y: 36, autoAlpha: 0, duration: 1.1, ease: "power3.out", stagger: 0.09, clearProps: "all", scrollTrigger });
  });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
