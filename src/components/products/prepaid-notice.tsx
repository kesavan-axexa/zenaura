import { cn } from "@/lib/utils";
import type { NoticeContent } from "@/types/content";

export function PrepaidNotice({ title, description, stacked = false, className }: NoticeContent & { stacked?: boolean; className?: string }) {
  return (
    <aside className={cn("grid gap-x-10 gap-y-1 border-y border-ink/15 py-6", !stacked && "md:grid-cols-[auto_1fr]", className)}>
      <h3 className="text-[1.15rem] font-medium tracking-tight">{title}</h3>
      <p className="max-w-[70ch] text-muted">{description}</p>
    </aside>
  );
}
