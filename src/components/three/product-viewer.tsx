"use client";

import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { usePackagingScene } from "@/hooks/use-packaging-scene";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types/content";
import type { Packaging } from "@/types/product";

interface ProductViewerProps {
  packaging?: Packaging;
  brand: string;
  image: ImageAsset;
  labels: { hint: string; control: string };
}

/** Drag or use the arrow keys to turn the pack. Falls back to the photo. */
export function ProductViewer({ packaging, brand, image, labels }: ProductViewerProps) {
  const { canvasRef, sceneRef, ready } = usePackagingScene(packaging, brand, "product");
  const angle = useRef(0);
  const dragFrom = useRef<number | null>(null);

  const turnBy = (radians: number) => {
    angle.current += radians;
    sceneRef.current?.turnTo(angle.current);
  };
  const onPointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    dragFrom.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (dragFrom.current === null) return;
    turnBy((event.clientX - dragFrom.current) * 0.012);
    dragFrom.current = event.clientX;
  };
  const endDrag = () => {
    dragFrom.current = null;
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    turnBy(event.key === "ArrowRight" ? 0.4 : -0.4);
  };

  return (
    <div className="relative mx-auto aspect-4/5 w-full max-w-[34rem]">
      <ImageWithFallback src={image.src} alt={image.alt} fill preload sizes="(min-width: 1024px) 40vw, 90vw" className={cn("object-contain", ready && "opacity-0")} />
      <canvas
        ref={canvasRef}
        role={ready ? "img" : undefined}
        aria-label={ready ? labels.control : undefined}
        aria-hidden={!ready}
        tabIndex={ready ? 0 : -1}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
        className={cn("absolute inset-0 size-full cursor-grab touch-pan-y active:cursor-grabbing", !ready && "pointer-events-none opacity-0")}
      />
      {ready && <p className="pointer-events-none absolute inset-x-0 bottom-0 text-center text-sm text-white/70">{labels.hint}</p>}
    </div>
  );
}
