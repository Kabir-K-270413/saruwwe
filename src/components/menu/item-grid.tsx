import { MenuItemCard } from "@/components/menu/menu-item-card";
import type { MenuItem } from "@/types";

export function ItemGrid({ items }: { items: MenuItem[] }) {
  if (items.length === 0) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        No items in this category yet — check back soon.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <MenuItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}
