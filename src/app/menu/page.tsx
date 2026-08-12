import { CategoryFilter } from "@/components/menu/category-filter";
import { ItemGrid } from "@/components/menu/item-grid";
import { getCategories, getMenuItems, getMenuItemsByCategory } from "@/data/menu";

export const metadata = {
  title: "Menu — Saruwwe",
};

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const categories = await getCategories();
  const items = category ? await getMenuItemsByCategory(category) : await getMenuItems();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Menu</h1>
        <p className="mt-2 text-muted-foreground">Everything on the menu, made fresh to order.</p>
      </div>
      <CategoryFilter categories={categories} activeCategory={category} />
      <ItemGrid items={items} />
    </div>
  );
}
