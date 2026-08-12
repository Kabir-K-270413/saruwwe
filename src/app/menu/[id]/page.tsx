import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { ItemGallery } from "@/components/item-detail/item-gallery";
import { ItemInfo } from "@/components/item-detail/item-info";
import { RelatedItems } from "@/components/item-detail/related-items";
import { getMenuItem, getRelatedMenuItems } from "@/data/menu";

export default async function MenuItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getMenuItem(id);

  if (!item) notFound();

  const relatedItems = await getRelatedMenuItems(id);

  return (
    <div>
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <Link
          href="/menu"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" /> Back to menu
        </Link>
      </div>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-8 sm:px-6 lg:grid-cols-2">
        <ItemGallery item={item} />
        <ItemInfo item={item} />
      </div>
      <RelatedItems items={relatedItems} />
    </div>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getMenuItem(id);
  return { title: item ? `${item.name} — Saruwwe` : "Item not found — Saruwwe" };
}
