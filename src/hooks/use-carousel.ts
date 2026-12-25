"use client";

import { useState } from "react";

export function useCarousel(length: number) {
  const [index, setIndex] = useState(0);
  return {
    index,
    next: () => setIndex((current) => (current + 1) % length),
    previous: () => setIndex((current) => (current - 1 + length) % length),
  };
}
