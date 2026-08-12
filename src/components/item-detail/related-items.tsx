import { MenuItemCard } from "@/components/menu/menu-item-card";
import type { MenuItem } from "@/types";

export function RelatedItems({ items }: { items: MenuItem[] }) {
  if (items.length === 0) return null;

  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="text-xl font-semibold tracking-tight">You might also like</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
