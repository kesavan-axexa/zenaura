import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  description?: string;
  as?: "h1" | "h2";
  className?: string;
  /** Places the description beside the title on wide screens. */
  split?: boolean;
}

export function SectionHeading({ title, description, as: Tag = "h2", className, split = false }: SectionHeadingProps) {
  return (
    <div className={cn(split && "lg:flex lg:items-end lg:justify-between lg:gap-16", className)}>
      <Tag className="max-w-[13ch] text-display">{title}</Tag>
      {description && <p className={cn("mt-6 max-w-[34ch] text-lead opacity-80", split && "lg:mt-0 lg:shrink-0 lg:pb-2")}>{description}</p>}
    </div>
  );
}
