import { Hero } from "@/components/home/hero";
import { FeaturedItems } from "@/components/home/featured-items";
import { CategoryGrid } from "@/components/home/category-grid";
import { getCategories, getPopularMenuItems } from "@/data/menu";

export default async function HomePage() {
  const [popularItems, categories] = await Promise.all([getPopularMenuItems(), getCategories()]);

  return (
    <>
      <Hero />
      <FeaturedItems items={popularItems} />
      <CategoryGrid categories={categories} />
    </>
  );
}
