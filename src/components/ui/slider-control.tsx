import { ArrowGlyph } from "@/components/icons/glyphs";
import { cn, padNumber } from "@/lib/utils";

interface SliderControlProps {
  index: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
  labels: { previous: string; next: string };
  on?: "dark" | "light";
  className?: string;
}

export function SliderControl({ index, total, onPrevious, onNext, labels, on = "light", className }: SliderControlProps) {
  const dark = on === "dark";
  const ring = cn("grid size-12 shrink-0 place-items-center rounded-full border p-1 transition-colors", dark ? "border-white/30 hover:border-white" : "border-ink/25 hover:border-ink");
  return (
    <div className={cn("flex items-center gap-2", dark ? "text-white" : "text-ink", className)}>
      <button type="button" onClick={onPrevious} aria-label={labels.previous} className={ring}>
        <span className={cn("grid size-full place-items-center rounded-full", dark ? "bg-white/15" : "bg-ink/10")}>
          <ArrowGlyph direction="left" className="size-4" />
        </span>
      </button>
      <span className="h-px flex-1 bg-current opacity-40" />
      <span className="px-1 text-[0.95rem] tabular-nums" aria-hidden="true">
        {padNumber(index + 1)}
        <span className="opacity-60">/{padNumber(total)}</span>
      </span>
      <span className="h-px flex-1 bg-current opacity-40" />
      <button type="button" onClick={onNext} aria-label={labels.next} className={ring}>
        <span className={cn("grid size-full place-items-center rounded-full", dark ? "bg-white text-ink" : "bg-forest text-white")}>
          <ArrowGlyph direction="right" className="size-4" />
        </span>
      </button>
    </div>
  );
}
