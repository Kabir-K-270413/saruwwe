import { MenuItemVisual } from "@/components/shared/menu-item-visual";
import type { MenuItem } from "@/types";

export function ItemGallery({ item }: { item: MenuItem }) {
  return <MenuItemVisual item={item} className="aspect-square w-full rounded-2xl" />;
}
