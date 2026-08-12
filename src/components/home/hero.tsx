import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-20 sm:px-6 sm:py-28">
        <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Saruwwe Breakfast Cafe
        </span>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
          Breakfast, done beautifully.
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          Fresh pancakes, farm eggs and specialty coffee — made from scratch, every single morning.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild size="lg">
            <Link href="/menu">View the Menu</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/about">Visit Us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
