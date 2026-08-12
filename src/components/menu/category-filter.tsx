import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Category } from "@/types";

export function CategoryFilter({
  categories,
  activeCategory,
}: {
  categories: Category[];
  activeCategory?: string;
}) {
  return (
    <div className="mb-8 flex flex-wrap gap-2">
      <Link
        href="/menu"
        className={cn(
          "rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent",
          !activeCategory && "bg-foreground text-background hover:bg-foreground/90"
        )}
      >
        All
      </Link>
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/menu?category=${category.id}`}
          className={cn(
            "rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent",
            activeCategory === category.id && "bg-foreground text-background hover:bg-foreground/90"
          )}
        >
          {category.name}
        </Link>
      ))}
    </div>
  );
}
