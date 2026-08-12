"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, Flame, HelpCircle, Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/format";
import type { MenuItem, MenuItemTag } from "@/types";

const TAG_LABELS: Record<MenuItemTag, string> = {
  vegetarian: "Vegetarian",
  vegan: "Vegan",
  "gluten-free": "Gluten-free",
  spicy: "Spicy",
};

export function ItemInfo({ item }: { item: MenuItem }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  function handleAddToCart() {
    addItem(item.id, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1500);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-3xl font-semibold tracking-tight">{item.name}</h1>
          {item.isPopular && <Badge variant="secondary">Popular</Badge>}
        </div>
        <p className="mt-2 text-2xl font-semibold">{formatPrice(item.price)}</p>
      </div>

      <p className="text-muted-foreground">{item.description}</p>

      {item.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {TAG_LABELS[tag]}
            </Badge>
          ))}
        </div>
      )}

      <div className="flex items-center gap-6 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Clock className="h-4 w-4" /> {item.prepTimeMinutes} min
        </span>
        <span className="flex items-center gap-1.5">
          <Flame className="h-4 w-4" /> {item.calories} cal
        </span>
      </div>

      <Separator />

      <div>
        <h2 className="text-sm font-medium">Ingredients</h2>
        <p className="mt-1 text-sm text-muted-foreground">{item.ingredients.join(", ")}</p>
      </div>

      <Separator />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center rounded-full border border-border">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-8 text-center text-sm font-medium">{quantity}</span>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Increase quantity"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <Button size="lg" className="flex-1" onClick={handleAddToCart}>
          {justAdded ? "Added to cart" : `Add ${quantity > 1 ? `${quantity} ` : ""}to cart`}
        </Button>
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <Button asChild variant="outline">
          <Link href="/cart">
            <ShoppingBag className="h-4 w-4" /> View Cart
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/faq">
            <HelpCircle className="h-4 w-4" /> FAQ
          </Link>
        </Button>
      </div>
    </div>
  );
}
