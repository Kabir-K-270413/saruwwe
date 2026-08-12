"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MenuItemVisual } from "@/components/shared/menu-item-visual";
import { useCart } from "@/context/cart-context";
import { formatPrice } from "@/lib/format";
import type { MenuItem } from "@/types";

export function MenuItemCard({ item }: { item: MenuItem }) {
  const { addItem } = useCart();

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-md">
      <Link href={`/menu/${item.id}`} className="block">
        <MenuItemVisual item={item} className="aspect-[4/3] w-full" />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/menu/${item.id}`} className="font-medium leading-snug hover:underline">
            {item.name}
          </Link>
          {item.isPopular && (
            <Badge variant="secondary" className="shrink-0">
              Popular
            </Badge>
          )}
        </div>
        <p className="line-clamp-2 text-sm text-muted-foreground">{item.shortDescription}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-semibold">{formatPrice(item.price)}</span>
          <Button size="sm" onClick={() => addItem(item.id)}>
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}
