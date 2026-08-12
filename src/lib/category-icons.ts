import { Coffee, Croissant, CupSoda, Donut, Egg, Salad, type LucideIcon } from "lucide-react";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "pancakes-waffles": Donut,
  "egg-specialties": Egg,
  "pastries-bakery": Croissant,
  "smoothies-juices": CupSoda,
  "coffee-tea": Coffee,
  "healthy-bowls": Salad,
};

export function getCategoryIcon(categoryId: string): LucideIcon {
  return CATEGORY_ICONS[categoryId] ?? Coffee;
}
