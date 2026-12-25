"use client";

import { useEffect, useRef, useState } from "react";
import type { PackagingScene } from "@/lib/three/packaging-scene";
import type { Packaging } from "@/types/product";

/**
 * Loads three.js once the browser is idle and mounts a live pack on a canvas.
 * `ready` stays false for reduced motion, data saver or missing WebGL, so the
 * still image simply remains in place.
 */
export function usePackagingScene(packaging: Packaging | undefined, brand: string, view: "hero" | "product") {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<PackagingScene | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!canvas || !packaging || saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;

    const start = async () => {
      try {
        const fontFamily = getComputedStyle(document.body).fontFamily;
        const [{ mountPackagingScene }] = await Promise.all([import("@/lib/three/packaging-scene"), document.fonts.load(`400 64px ${fontFamily}`)]);
        if (cancelled) return;
        sceneRef.current = mountPackagingScene(canvas, { ...packaging, brand, fontFamily }, view);
        setReady(true);
      } catch {
        // No WebGL: keep the still image.
      }
    };

    const canIdle = "requestIdleCallback" in window;
    const handle = canIdle ? window.requestIdleCallback(start, { timeout: 2500 }) : setTimeout(start, 600);
    return () => {
      cancelled = true;
      if (canIdle) window.cancelIdleCallback(handle as number);
      else clearTimeout(handle);
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [packaging, brand, view]);

  return { canvasRef, sceneRef, ready };
}
