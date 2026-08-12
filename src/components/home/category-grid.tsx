import Link from "next/link";
import { getCategoryIcon } from "@/lib/category-icons";
import type { Category } from "@/types";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Explore the menu</h2>
        <p className="mt-1 text-muted-foreground">Find exactly what you&apos;re craving.</p>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const Icon = getCategoryIcon(category.id);
            return (
              <Link
                key={category.id}
                href={`/menu?category=${category.id}`}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center transition-shadow hover:shadow-md"
              >
                <Icon className="h-8 w-8 text-foreground/70" strokeWidth={1.25} />
                <span className="text-sm font-medium leading-snug">{category.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
