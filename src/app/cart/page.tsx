import { CartView } from "@/components/cart/cart-view";
import { getMenuItems } from "@/data/menu";

export const metadata = {
  title: "Cart — Saruwwe",
};

export default async function CartPage() {
  const menuItems = await getMenuItems();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Your Cart</h1>
      <CartView menuItems={menuItems} />
    </div>
  );
}
