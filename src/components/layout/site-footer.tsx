import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/cart", label: "Cart" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-lg font-semibold tracking-tight">Saruwwe</p>
          <p className="text-sm text-muted-foreground">Breakfast, done beautifully.</p>
        </div>
        <nav className="flex flex-wrap gap-6 text-sm text-muted-foreground">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground sm:px-6">
        Saruwwe · Breakfast cafe
      </div>
    </footer>
  );
}
