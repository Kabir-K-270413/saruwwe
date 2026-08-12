import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { MenuItemCard } from "@/components/menu/menu-item-card";
import type { MenuItem } from "@/types";

export function FeaturedItems({ items }: { items: MenuItem[] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Popular right now</h2>
          <p className="mt-1 text-muted-foreground">The dishes our regulars order the most.</p>
        </div>
        <Link
          href="/menu"
          className="hidden shrink-0 items-center gap-1 text-sm font-medium hover:underline sm:flex"
        >
          Full menu <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
