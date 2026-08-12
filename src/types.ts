// Shared data shapes for the app. These types are the contract between
// src/data/* (currently mock, later Supabase) and everything else.

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface MenuItem {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  price: number;
  shortDescription: string;
  description: string;
  ingredients: string[];
  tags: MenuItemTag[];
  calories: number;
  prepTimeMinutes: number;
  isPopular: boolean;
}

export type MenuItemTag = "vegetarian" | "vegan" | "gluten-free" | "spicy";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CafeHours {
  day: string;
  hours: string;
}

export interface CafeInfo {
  name: string;
  tagline: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  hours: CafeHours[];
  socials: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
}

// Client-side cart shape (not part of the swappable data layer).
export interface CartItem {
  menuItemId: string;
  quantity: number;
}
