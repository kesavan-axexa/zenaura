import { cn } from "@/lib/utils";

const variants = {
  /** Runs left to right, crossing the centre of each of five columns. */
  horizontal: {
    viewBox: "0 0 1200 160",
    main: "M0 70C60 40 90 78 120 80s110 34 170 14c30-10 45-14 70-14 70 0 80-38 140-34 50 4 60 34 100 34s70 36 130 30c50-5 65-30 110-30 60 0 80-34 140-24 50 8 60 24 100 24 50 0 80-22 120-8",
    fine: "M190 104c20 26 60 20 82 46M150 86c14 24 8 40 26 60M300 92c10-30 40-34 50-62M440 58c-6-24 20-30 18-52M540 50c24 24 14 50 44 70M660 102c10 30 46 22 58 50M790 90c-6-26 22-34 20-64M900 62c18-20 44-16 58-40M985 62c10 34 40 30 48 66M1100 78c14 22 44 18 56 44M236 106c-6 20 10 30 6 48M710 110c-10 18 4 28-4 46",
  },
  vertical: {
    viewBox: "0 0 80 1000",
    main: "M40 0c-16 50 10 80 0 125s-22 80-6 130 6 80 6 120 22 70 8 130-8 70-8 120-24 80-8 130 8 75 8 125 12 70 0 120",
    fine: "M34 170C14 190 20 220 4 240M42 320c18 16 12 44 32 60M48 480c-20 20-40 14-46 44M38 640c22 14 18 44 38 56M34 780c-18 14-14 40-32 52M42 900c14 12 12 30 30 40M46 440c14 10 10 26 24 34",
  },
  crown: {
    viewBox: "0 0 1200 420",
    main: "M600 0c0 70-60 90-140 120S300 200 180 220 40 300 0 330M600 0c0 70 60 90 140 120s160 80 280 100 140 80 180 110M600 0c-6 120 10 220 0 420M560 84c-40 90-110 120-150 200s-60 90-90 136M640 84c40 90 110 120 150 200s60 90 90 136",
    fine: "M460 120c-60 10-120 0-190 40M380 160c-30 60-100 70-140 150M740 120c60 10 120 0 190 40M820 160c30 60 100 70 140 150M600 160c-30 60-40 120-90 180M600 200c30 60 40 110 90 170M180 220c-40 40-50 90-90 120M1020 220c40 40 50 90 90 120M430 260c-10 50 10 80-10 140M770 260c10 50-10 80 10 140",
  },
};

interface RootIllustrationProps {
  variant: keyof typeof variants;
  className?: string;
  /** Lets the drawing stretch to its box; line weight stays constant. */
  stretch?: boolean;
}

export function RootIllustration({ variant, className, stretch = false }: RootIllustrationProps) {
  const { viewBox, main, fine } = variants[variant];
  return (
    <svg viewBox={viewBox} preserveAspectRatio={stretch ? "none" : "xMidYMid meet"} className={cn("overflow-visible", className)} fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
      <path d={main} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      <path d={fine} strokeWidth="0.8" opacity="0.6" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
