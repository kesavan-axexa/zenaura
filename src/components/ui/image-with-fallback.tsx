"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { RootMark } from "@/components/icons/glyphs";
import { cn } from "@/lib/utils";

/** Next.js image that shows a quiet branded panel if the file is missing. */
export function ImageWithFallback({ className, alt, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span role={alt ? "img" : undefined} aria-label={alt || undefined} className={cn("grid place-items-center bg-sage text-pine", props.fill && "absolute inset-0", className)}>
        <RootMark className="size-12" />
      </span>
    );
  }
  return <Image alt={alt} className={className} onError={() => setFailed(true)} {...props} />;
}
