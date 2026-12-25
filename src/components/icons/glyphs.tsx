interface GlyphProps {
  className?: string;
}

const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

const arrowPaths = {
  "up-right": "M6 14 14 6M7.5 6H14v6.5",
  down: "M10 3.5v13M4.5 11l5.5 5.5 5.5-5.5",
  left: "M12 4.5 6.5 10l5.5 5.5",
  right: "M8 4.5 13.5 10 8 15.5",
};

export function ArrowGlyph({ direction, className = "size-5" }: GlyphProps & { direction: keyof typeof arrowPaths }) {
  return (
    <svg viewBox="0 0 20 20" className={className} {...line}>
      <path d={arrowPaths[direction]} />
    </svg>
  );
}

export function CheckGlyph({ className = "size-5" }: GlyphProps) {
  return (
    <svg viewBox="0 0 20 20" className={className} {...line}>
      <path d="M3.5 11c2 1 3 2.5 4 4.5C9.5 10.5 12.5 7 17 4.5" />
    </svg>
  );
}

export function StarGlyph({ className = "size-4", filled = true }: GlyphProps & { filled?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1" strokeLinejoin="round" aria-hidden="true">
      <path d="m10 1.8 2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.7l-5.1 2.8L6 11.8l-4.3-4 5.8-.7L10 1.8Z" />
    </svg>
  );
}

/** Brand mark: a seedling above ground with its roots below. */
export function RootMark({ className = "size-7" }: GlyphProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...line} strokeWidth={1.3}>
      <path d="M16 15V9M16 11c-4 0-6.5-2-7-6.5C13.5 4.5 16 7 16 11Zm0-1.5c0-4 2.5-6.5 7-6.5-.3 4.5-3 6.5-7 6.5Z" />
      <path d="M16 15c0 5-3 6-5.5 8.5C9 25 8 27 8 29.5M16 15c0 5 3 6 5.5 8.5C23 25 24 27 24 29.5M16 15v15M11.5 22.5C9 22.5 6 23.5 4 26M20.5 22.5c2.5 0 5.5 1 7.5 3.5" />
    </svg>
  );
}
