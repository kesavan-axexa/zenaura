import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { cn } from "@/lib/utils";
import type { GalleryImage, GalleryShape } from "@/types/gallery";

const spans: Record<GalleryShape, string> = {
  large: "col-span-2 row-span-2",
  tall: "row-span-2",
  wide: "col-span-2",
  square: "",
};

/** Cells are sized by the grid, so images never shift the layout. */
export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  return (
    <ul className="grid grid-flow-dense auto-rows-[44vw] grid-cols-2 gap-2 lg:auto-rows-[21vw] lg:grid-cols-4 lg:gap-3">
      {images.map((image) => {
        const shape = image.shape ?? "square";
        return (
          <li key={image.src} className={cn("group relative overflow-hidden rounded-[var(--radius-frame)] bg-stone", spans[shape])}>
            <ImageWithFallback src={image.src} alt={image.alt} fill sizes={shape === "large" || shape === "wide" ? "(min-width: 1024px) 50vw, 96vw" : "(min-width: 1024px) 25vw, 48vw"} className="object-cover transition-transform duration-[1.4s] ease-calm group-hover:scale-[1.05]" />
            {image.category && (
              <p className="absolute bottom-3 left-3 translate-y-2 rounded-full bg-ivory px-3 py-1 text-[0.8125rem] opacity-0 transition duration-500 ease-calm group-hover:translate-y-0 group-hover:opacity-100">{image.category}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
