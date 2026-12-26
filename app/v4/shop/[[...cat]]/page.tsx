import type { Metadata } from "next";
import Link from "next/link";
import { Grid } from "@/components/v4/grid";
import { Motion } from "@/components/v4/motion";
import { Nav } from "@/components/v4/nav";
import { categories, collections, inCollection } from "@/lib/data";

type Props = { params: Promise<{ cat?: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(collections).map((c) => ({ cat: c === "all" ? [] : [c] }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).cat?.[0] ?? "all";
  return { title: `${slug === "all" ? "Shop all" : collections[slug].name} | HALAF` };
}

export default async function Shop({ params }: Props) {
  const slug = (await params).cat?.[0] ?? "all";
  const tab = (on: boolean) => `whitespace-nowrap py-14 transition ${on ? "text-blue underline underline-offset-[6px]" : "hover:text-blue"}`;
  return (
    <>
      <Nav />
      <div className="px-20 pt-60 md:px-28">
        <Motion as="header" className="mo grid gap-20 border-y border-blue py-20 text-blue md:grid-cols-[1fr_auto] md:gap-60 md:py-24">
          <h1 className="max-w-[24ch] text-[clamp(28px,3.7vw,58px)] font-semibold leading-[1.02] tracking-[-.045em]">
            <em className="font-bold">{slug === "all" ? "The collection." : `${collections[slug].name}.`}</em> Loose denim and the few things that go with it, cut to be worn hard and kept long.
          </h1>
          <nav aria-label="More" className="flex gap-x-24 text-[14px] font-medium md:flex-col md:text-right">
            <Link href="/v4/journal" className="py-6 hover:underline">About HALAF</Link>
            <Link href="/v4/journal/pick-a-fit" className="py-6 hover:underline">Pick a fit</Link>
            <Link href="/v4/journal/wash-less" className="py-6 hover:underline">Denim care</Link>
          </nav>
        </Motion>
        <nav aria-label="Collections" className="no-bar flex gap-24 overflow-x-auto pt-8 text-[15px] font-medium">
          <Link href="/v4/shop" aria-current={slug === "all" ? "page" : undefined} className={tab(slug === "all")}>All</Link>
          {categories.map((c) => <Link key={c.slug} href={`/v4/shop/${c.slug}`} aria-current={slug === c.slug ? "page" : undefined} className={tab(slug === c.slug)}>{c.name}</Link>)}
        </nav>
        <Grid items={inCollection("v4", slug)} />
      </div>
    </>
  );
}
