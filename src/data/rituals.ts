import type { RitualContent } from "@/types/content";

export const ritualContent: RitualContent = {
  title: "Make it a ritual",
  description: "Four small steps. What matters most is coming back to them.",
  image: { src: "/images/scenes/oil-hands.webp", alt: "Oil being poured from a small glass bottle into an open palm" },
  steps: [
    { title: "Cleanse", description: "Wash the day away with lukewarm water and a gentle cleanser.", moment: "Two minutes" },
    { title: "Care", description: "Press a few drops of serum into damp skin, or oil into the scalp.", moment: "One minute" },
    { title: "Nourish", description: "Seal it in with cream or balm, using slow, upward strokes.", moment: "Two minutes" },
    { title: "Repeat", description: "Tomorrow, do it again. Consistency is the whole secret.", moment: "Every day" },
  ],
};
