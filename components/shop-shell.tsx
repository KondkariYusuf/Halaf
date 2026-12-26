import Link from "next/link";
import { categories, type V } from "@/lib/data";
import { themes } from "@/lib/theme";
import { Logo, SiteHeader } from "./ui";

/* Header, footer and page width for the shop pages. `shop` resets the unit to real pixels. */
export function ShopShell({ v, children }: { v: "v1" | "v3"; children: React.ReactNode }) {
  const t = themes[v];
  return (
    <div className={`${v} grain min-h-dvh bg-ink ${t.font}`}>
      <SiteHeader v={v} />
      <div className="shop flex min-h-dvh flex-col">
        <main className="flex-1 pb-80 desk:pb-120">{children}</main>
        <footer className={`flex flex-col gap-24 border-t border-line px-20 py-32 sm:flex-row sm:items-center sm:justify-between ${t.gutter}`}>
          <Logo v={v} className="fs-19" />
          <nav aria-label="Footer" className={`flex flex-wrap gap-x-24 gap-y-2 ${t.small}`}>
            {categories.map((c) => <Link key={c.slug} href={`/${v}/shop/${c.slug}`} className="py-10 transition hover:text-paper">{c.name}</Link>)}
          </nav>
        </footer>
      </div>
    </div>
  );
}
