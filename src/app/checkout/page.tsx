import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Checkout — Saruwwe",
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Checkout is coming soon</h1>
      <p className="text-muted-foreground">
        We&apos;re still setting up online ordering. For now, give us a call or stop by in person to
        place your order.
      </p>
      <Button asChild>
        <Link href="/menu">Back to menu</Link>
      </Button>
    </div>
  );
}
