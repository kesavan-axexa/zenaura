import { RootIllustration } from "@/components/icons/root-illustration";
import { Parallax } from "@/components/motion/parallax";
import { SectionReveal } from "@/components/motion/section-reveal";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import type { Ingredient, IngredientSectionContent } from "@/types/content";

/** Leaf and pebble outlines, one per card, so no two neighbours match. */
const shapes = [
  { outline: "rounded-[48%_52%_44%_56%/58%_46%_54%_42%]", offset: "" },
  { outline: "rounded-[50%_50%_8%_50%/42%_42%_8%_58%]", offset: "lg:mt-28" },
  { outline: "rounded-[56%_44%_52%_48%/44%_56%_44%_56%]", offset: "lg:mt-8" },
  { outline: "rounded-[8%_50%_50%_50%/8%_42%_58%_42%]", offset: "lg:mt-36" },
];

export function IngredientCard({ ingredient, outline }: { ingredient: Ingredient; outline: string }) {
  return (
    <article>
      <div className={cn("relative aspect-4/5 overflow-hidden", outline)}>
        <Parallax amount={5}>
          <ImageWithFallback src={ingredient.image} alt={ingredient.name} fill sizes="(min-width: 1024px) 23vw, 46vw" className="object-cover" />
        </Parallax>
      </div>
      <h3 className="mt-6 text-title">{ingredient.name}</h3>
      {ingredient.botanicalName && <p className="text-sage italic">{ingredient.botanicalName}</p>}
      <p className="mt-3 max-w-[32ch] text-white/80">{ingredient.description}</p>
      {ingredient.benefit && <p className="mt-3 border-t border-white/25 pt-3 max-sm:hidden">{ingredient.benefit}</p>}
    </article>
  );
}

export function IngredientSection({ title, description, ingredients }: IngredientSectionContent & { ingredients: Ingredient[] }) {
  return (
    <section id="ingredients" className="frame on-dark mt-3 bg-night text-white">
      <RootIllustration variant="crown" className="absolute inset-x-0 top-0 w-full text-sage/15" />
      <div className="gutter section-space relative">
        <SectionReveal>
          <SectionHeading title={title} description={description} split />
        </SectionReveal>
        <SectionReveal effect="stagger" className="mt-14 grid grid-cols-2 gap-x-4 gap-y-14 lg:mt-20 lg:grid-cols-4 lg:gap-x-8">
          {ingredients.map((ingredient, index) => {
            const shape = shapes[index % shapes.length];
            return (
              <div key={ingredient.name} className={shape.offset}>
                <IngredientCard ingredient={ingredient} outline={shape.outline} />
              </div>
            );
          })}
        </SectionReveal>
      </div>
    </section>
  );
}
