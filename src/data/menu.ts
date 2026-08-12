import type { Category, MenuItem } from "@/types";
import { categories } from "@/data/mock/categories";
import { menuItems } from "@/data/mock/menu-items";

export async function getMenuItems(): Promise<MenuItem[]> {
  return menuItems;
}

export async function getMenuItem(id: string): Promise<MenuItem | undefined> {
  return menuItems.find((item) => item.id === id);
}

export async function getMenuItemsByCategory(categoryId: string): Promise<MenuItem[]> {
  return menuItems.filter((item) => item.categoryId === categoryId);
}

export async function getPopularMenuItems(): Promise<MenuItem[]> {
  return menuItems.filter((item) => item.isPopular);
}

export async function getRelatedMenuItems(id: string, limit = 4): Promise<MenuItem[]> {
  const item = await getMenuItem(id);
  if (!item) return [];
  return menuItems.filter((other) => other.categoryId === item.categoryId && other.id !== id).slice(0, limit);
}

export async function getCategories(): Promise<Category[]> {
  return categories;
}

export async function getCategory(id: string): Promise<Category | undefined> {
  return categories.find((category) => category.id === id);
}
