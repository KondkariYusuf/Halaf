import Link from "next/link";
import { Logo } from "@/components/ui";
import { categories } from "@/lib/data";
import { pages } from "@/lib/pages";

export function Footer() {
  const a = "py-8 transition hover:text-blue";
  return (
    <footer className="mt-100 grid gap-30 border-t border-line px-20 py-36 md:mt-140 md:grid-cols-[1fr_auto_auto] md:gap-90 md:px-28 md:py-48">
      <Logo v="v4" className="!font-bold !tracking-[.32em] text-[26px]" />
      <nav aria-label="Shop" className="flex flex-col text-[15px]">
        {categories.map((c) => <Link key={c.slug} href={`/v4/shop/${c.slug}`} className={a}>{c.name}</Link>)}
      </nav>
      <nav aria-label="More" className="flex flex-col text-[15px]">
        {pages.map((p) => <Link key={p.href} href={p.href} className={a}>{p.label}</Link>)}
      </nav>
    </footer>
  );
}
