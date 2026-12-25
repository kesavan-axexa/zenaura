"use client";

import { useEffect, useRef, type RefObject } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Runs a GSAP setup scoped to an element, only when the visitor allows motion.
 * Everything it creates is reverted on unmount or when that setting changes.
 */
export function useMotion<T extends HTMLElement>(setup: (element: T) => void): RefObject<T | null> {
  const ref = useRef<T>(null);
  const setupRef = useRef(setup);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const media = gsap.matchMedia(element);
    media.add("(prefers-reduced-motion: no-preference)", () => setupRef.current(element));
    return () => media.revert();
  }, []);

  return ref;
}
