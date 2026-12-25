"use client";

import Image from "next/image";
import { useEffect } from "react";
import { usePackagingScene } from "@/hooks/use-packaging-scene";
import { HERO_JAR_REGION } from "@/lib/three/hero-region";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types/content";
import type { Packaging } from "@/types/product";

const percent = (value: number) => `${value * 100}%`;
const region = {
  left: percent(HERO_JAR_REGION.left),
  top: percent(HERO_JAR_REGION.top),
  width: percent(HERO_JAR_REGION.width),
  height: percent(HERO_JAR_REGION.height),
};

/** The still jar paints first; the live one replaces it in the same spot. */
export function HeroJar({ packaging, brand, poster }: { packaging: Packaging; brand: string; poster: ImageAsset }) {
  const { canvasRef, sceneRef, ready } = usePackagingScene(packaging, brand, "hero");

  useEffect(() => {
    if (!ready) return;
    let pointer = 0;
    const update = () => {
      const scrolled = Math.min(window.scrollY / window.innerHeight, 1);
      sceneRef.current?.turnTo(pointer * 0.34 - scrolled * 0.9);
    };
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer = event.clientX / window.innerWidth - 0.5;
      if (window.scrollY < window.innerHeight) update();
    };
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 1.1) update();
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ready, sceneRef]);

  return (
    <div className="absolute" style={region}>
      <Image src={poster.src} alt={poster.alt} fill preload sizes="(min-width: 1024px) 38vw, 100vw" className={cn(ready && "opacity-0")} />
      <canvas ref={canvasRef} aria-hidden="true" className={cn("absolute inset-0 size-full", !ready && "opacity-0")} />
    </div>
  );
}
