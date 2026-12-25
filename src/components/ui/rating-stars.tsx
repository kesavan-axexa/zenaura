import { StarGlyph } from "@/components/icons/glyphs";
import { cn } from "@/lib/utils";

export function RatingStars({ rating, reviewCount, className }: { rating: number; reviewCount?: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className="flex gap-0.5" role="img" aria-label={`Rated ${rating} out of 5`}>
        {[1, 2, 3, 4, 5].map((value) => (
          <StarGlyph key={value} filled={value <= Math.round(rating)} />
        ))}
      </span>
      {reviewCount !== undefined && <span className="text-sm opacity-70">({reviewCount})</span>}
    </div>
  );
}
