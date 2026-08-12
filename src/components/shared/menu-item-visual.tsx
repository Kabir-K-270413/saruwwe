import { cn } from "@/lib/utils";
import { getCategoryIcon } from "@/lib/category-icons";
import type { MenuItem } from "@/types";

export function MenuItemVisual({ item, className }: { item: MenuItem; className?: string }) {
  const Icon = getCategoryIcon(item.categoryId);
  return (
    <div
      className={cn(
        "flex items-center justify-center bg-gradient-to-br from-neutral-100 to-neutral-300 dark:from-neutral-800 dark:to-neutral-950",
        className
      )}
    >
      <Icon className="h-1/3 w-1/3 text-foreground/60" strokeWidth={1.25} />
    </div>
  );
}
