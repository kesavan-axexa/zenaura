"use client";

import type { ReactNode } from "react";
import { useMotion } from "@/hooks/use-motion";
import { gsap } from "@/lib/gsap";

/** One opening sequence, then a slow separation of the layers on scroll. */
export function HeroMotion({ children }: { children: ReactNode }) {
  const ref = useMotion<HTMLDivElement>((element) => {
    const part = (name: string) => element.querySelectorAll(`[data-hero="${name}"]`);
    if (window.scrollY < 40) {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(part("backdrop"), { scale: 1.12, duration: 2.6 }, 0)
        .from(part("scene"), { y: 60, scale: 1.05, transformOrigin: "50% 80%", duration: 2 }, 0)
        .from(part("word"), { yPercent: 105, duration: 1.5, ease: "power4.out", stagger: 0.12 }, 0.25)
        .from(part("copy"), { y: 24, autoAlpha: 0, duration: 1.2, stagger: 0.12 }, 0.9);
    }
    const scrollTrigger = { trigger: element, start: "top top", end: "bottom top", scrub: true };
    gsap.to(part("backdrop"), { yPercent: 9, ease: "none", scrollTrigger });
    gsap.to(element.querySelector(".hero-title"), { y: () => window.innerHeight * 0.16, ease: "none", scrollTrigger });
  });

  return (
    <div ref={ref} className="relative">
      {children}
    </div>
  );
}
