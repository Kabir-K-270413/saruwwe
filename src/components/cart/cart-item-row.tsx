"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MenuItemVisual } from "@/components/shared/menu-item-visual";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/format";
import type { MenuItem } from "@/types";

export function CartItemRow({ item, quantity }: { item: MenuItem; quantity: number }) {
  const { setQuantity, removeItem } = useCart();

  return (
    <div className="flex items-center gap-4 border-b border-border py-4">
      <Link href={`/menu/${item.id}`} className="shrink-0">
        <MenuItemVisual item={item} className="h-20 w-20 rounded-xl" />
      </Link>
      <div className="flex-1">
        <Link href={`/menu/${item.id}`} className="font-medium hover:underline">
          {item.name}
        </Link>
        <p className="text-sm text-muted-foreground">{formatPrice(item.price)} each</p>
      </div>
      <div className="flex items-center rounded-full border border-border">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full"
          onClick={() => setQuantity(item.id, quantity - 1)}
          aria-label="Decrease quantity"
        >
          <Minus className="h-4 w-4" />
        </Button>
        <span className="w-8 text-center text-sm font-medium">{quantity}</span>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full"
          onClick={() => setQuantity(item.id, quantity + 1)}
          aria-label="Increase quantity"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <p className="w-20 text-right font-semibold">{formatPrice(item.price * quantity)}</p>
      <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)} aria-label="Remove item">
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
