import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";

export function CartSummary({ subtotal }: { subtotal: number }) {
  return (
    <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-border p-6">
      <div className="flex items-center justify-between text-lg font-semibold">
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <p className="text-sm text-muted-foreground">
        Taxes and any delivery fees are calculated at checkout.
      </p>
      <Button asChild size="lg">
        <Link href="/checkout">Checkout</Link>
      </Button>
    </div>
  );
}
