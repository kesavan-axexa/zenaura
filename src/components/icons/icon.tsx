import type { ReactNode } from "react";

/** Hand-drawn line icons on a 48px grid. Add a path here to extend the set. */
const paths = {
  root: (
    <>
      <path d="M24 4v13c0 7-3 10-8 14-3 2.5-5 6-5.5 12" />
      <path d="M24 17c0 8 4 10 8 14 3 3 5 6 5.5 12" />
      <path d="M24 21c-.5 8 1 12 0 23M16.5 30.5c-4 .5-7 2-10 5M31.5 30.5c4 .5 7 2 10 5M24 33c-2 3-4 5-4.5 9M24 30c2 3 4 6 4.5 11" />
      <path d="M24 10c-4 0-7-2-8-6M24 13c4 0 7-2 8-6" />
    </>
  ),
  leaf: (
    <>
      <path d="M9 39C5 20 16 7 40 7c1 23-10 35-31 32Z" />
      <path d="M5 44C13 32 22 23 33 15M17 29.5V19M22.5 24.5l.5-10M19 28h11M24.5 22.5H35" />
    </>
  ),
  drop: (
    <>
      <path d="M24 4c8 11 13 18 13 25a13 13 0 0 1-26 0C11 22 16 15 24 4Z" />
      <path d="M24 42V22M24 31c-3-.5-5-2.5-5.5-6M24 35c3.5-.5 6-3 6.5-7" />
    </>
  ),
  cycle: (
    <>
      <path d="M40 20A17 17 0 0 0 9.5 15.5M8 28a17 17 0 0 0 30.5 4.5" />
      <path d="M9 6.5 9.3 16l9.2-.6M39 41.5l-.3-9.5-9.2.6" />
      <path d="M24 31c-5-4-5-9 0-14 5 5 5 10 0 14Zm0 0v-8" />
    </>
  ),
  bloom: (
    <>
      <path d="M24 26c-6-5-6-13 0-20 6 7 6 15 0 20Z" />
      <path d="M24 26c-8 1-14-4-16-13 7 0 12 2 14.5 6M24 26c8 1 14-4 16-13-7 0-12 2-14.5 6" />
      <path d="M24 26v18M24 38c-4 0-8-2-10-6M24 41c4 0 8-2 10-6" />
    </>
  ),
  hand: (
    <>
      <path d="M4 33c5-4 9-5 13-3l6 2.5c2.5 1 2 4.5-1 4.5h-6" />
      <path d="M24 35.5 38 28c3-1.5 6 1.5 3.5 4L30 41c-2 1.5-4 2-6.5 1.5L11 40l-7 2" />
      <path d="M26 6c5 6 7 9 7 12.5a7 7 0 0 1-14 0C19 15 21 12 26 6Z" />
    </>
  ),
  mortar: (
    <>
      <path d="M6 22h36c0 9-4 15-11 17v3H17v-3C10 37 6 31 6 22Z" />
      <path d="M24 22 35.5 5.5c1.5-2 5 0 3.7 2.5L31 22M12 22c0-5 2-9 6-12 2 5 1 9-2 12" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof paths;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
