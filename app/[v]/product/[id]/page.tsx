import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { ProductView } from "@/components/product-view";
import { ShopShell } from "@/components/shop-shell";
import { catalog, collections, type V } from "@/lib/data";
import { themes } from "@/lib/theme";

type Props = { params: Promise<{ v: string; id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => catalog.v1.map((p) => ({ id: p.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { v, id } = await params;
  const p = catalog[v as V].find((x) => x.id === id)!;
  return { title: `${p.long} | HALAF`, description: p.blurb };
}

export default async function ProductPage({ params }: Props) {
  const { v: raw, id } = await params;
  const v = raw as "v1" | "v3";
  const t = themes[v];
  const p = catalog[v].find((x) => x.id === id)!;
  const others = catalog[v].filter((x) => x.id !== id);
  const more = [...others.filter((x) => x.cat === p.cat), ...others.filter((x) => x.cat !== p.cat)].slice(0, 4);

  return (
    <ShopShell v={v}>
      <div className={`px-20 pt-84 desk:pt-[max(96px,8vw)] ${t.gutter}`}>
        <nav aria-label="Breadcrumb" className={`flex flex-wrap gap-x-10 ${t.small}`}>
          <Link href={`/${v}/shop`} className="py-6 hover:text-paper">Shop</Link><span className="py-6" aria-hidden="true">/</span>
          <Link href={`/${v}/shop/${p.cat}`} className="py-6 hover:text-paper">{collections[p.cat].name}</Link>
        </nav>
        <ProductView key={p.id} v={v} p={p} />
      </div>
      <section aria-labelledby="more" className={`px-20 pt-72 desk:pt-110 ${t.gutter}`}>
        <h2 id="more" className={t.h2}>Wear it with</h2>
        <ul className="mt-26 grid grid-cols-2 gap-x-12 gap-y-30 md:grid-cols-4 md:gap-x-20">
          {more.map((x) => <li key={x.id}><ProductCard v={v} p={x} /></li>)}
        </ul>
      </section>
    </ShopShell>
  );
}
