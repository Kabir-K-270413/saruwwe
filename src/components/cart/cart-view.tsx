"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartItemRow } from "@/components/cart/cart-item-row";
import { CartSummary } from "@/components/cart/cart-summary";
import { useCart } from "@/context/cart-context";
import type { MenuItem } from "@/types";

export function CartView({ menuItems }: { menuItems: MenuItem[] }) {
  const { items } = useCart();

  const rows = items
    .map((cartItem) => {
      const menuItem = menuItems.find((candidate) => candidate.id === cartItem.menuItemId);
      return menuItem ? { menuItem, quantity: cartItem.quantity } : null;
    })
    .filter((row): row is { menuItem: MenuItem; quantity: number } => row !== null);

  if (rows.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-center">
        <ShoppingBag className="h-10 w-10 text-muted-foreground" strokeWidth={1.25} />
        <p className="text-muted-foreground">Your cart is empty.</p>
        <Button asChild>
          <Link href="/menu">Browse the menu</Link>
        </Button>
      </div>
    );
  }

  const subtotal = rows.reduce((sum, row) => sum + row.menuItem.price * row.quantity, 0);

  return (
    <div className="mt-8">
      <div>
        {rows.map((row) => (
          <CartItemRow key={row.menuItem.id} item={row.menuItem} quantity={row.quantity} />
        ))}
      </div>
      <CartSummary subtotal={subtotal} />
    </div>
  );
}
