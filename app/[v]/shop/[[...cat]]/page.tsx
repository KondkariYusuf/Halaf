import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShopGrid } from "@/components/shop-grid";
import { ShopShell } from "@/components/shop-shell";
import { categories, collections, inCollection, type V } from "@/lib/data";
import { themes } from "@/lib/theme";

type Props = { params: Promise<{ v: string; cat?: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(collections).map((c) => ({ cat: c === "all" ? [] : [c] }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).cat?.[0] ?? "all";
  return { title: `${slug === "all" ? "Shop all" : collections[slug].name} | HALAF` };
}

export default async function Shop({ params }: Props) {
  const { v: raw, cat } = await params;
  const v = raw as V;
  const t = themes[v];
  const slug = cat?.[0] ?? "all";
  const name = collections[slug].name;
  const items = inCollection(v, slug);
  const chip = (on: boolean) => `whitespace-nowrap border-b-2 py-14 transition ${t.chip} ${on ? t.chipOn : "border-transparent text-ash hover:text-paper"}`;

  return (
    <ShopShell v={v}>
      <div className={`relative flex min-h-300 items-end overflow-hidden px-20 pb-28 pt-100 desk:min-h-[min(29vw,520px)] desk:pb-36 ${t.gutter}`}>
        <Image src={t.band} alt="" fill priority sizes="(min-width:1100px) 100vw, 200vw" className={`object-cover opacity-60 ${t.bandPos}`} />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#0c0c0b,transparent_75%),linear-gradient(180deg,#0c0c0bcc,transparent_35%)]" />
        <h1 className={`relative ${t.title}`}>
          {v === "v2"
            ? <>The <em className="block font-didone text-[.92em] font-medium leading-[.86] tracking-[-.055em] text-bone">{slug === "all" ? "Collection" : name}</em></>
            : slug === "all" ? "Shop all" : name}
        </h1>
      </div>

      <div className="relative">
        <nav aria-label="Collections" className={`no-bar flex gap-26 overflow-x-auto border-b border-line px-20 ${t.gutter}`}>
          <Link href={`/${v}/shop`} aria-current={slug === "all" ? "page" : undefined} className={chip(slug === "all")}>All</Link>
          {categories.map((c) => (
            <Link key={c.slug} href={`/${v}/shop/${c.slug}`} aria-current={slug === c.slug ? "page" : undefined} className={chip(slug === c.slug)}>{c.name}</Link>
          ))}
        </nav>
        <ShopGrid v={v} items={items} />
      </div>
    </ShopShell>
  );
}
