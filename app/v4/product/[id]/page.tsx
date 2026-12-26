import type { Metadata } from "next";
import Link from "next/link";
import { ProductView } from "@/components/product-view";
import { Motion } from "@/components/v4/motion";
import { wait } from "@/components/v4/wait";
import { Nav } from "@/components/v4/nav";
import { Tile } from "@/components/v4/tile";
import { catalog, collections } from "@/lib/data";
import { themes } from "@/lib/theme";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => catalog.v4.map((p) => ({ id: p.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = catalog.v4.find((x) => x.id === id)!;
  return { title: `${p.long} | HALAF`, description: p.blurb };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const p = catalog.v4.find((x) => x.id === id)!;
  const others = catalog.v4.filter((x) => x.id !== id);
  const more = [...others.filter((x) => x.cat !== p.cat), ...others.filter((x) => x.cat === p.cat)].slice(0, 4);
  return (
    <>
      <Nav />
      <div className="px-20 pt-72 md:px-28 md:pt-84">
        <nav aria-label="Breadcrumb" className="flex gap-10 text-[14px] text-ash">
          <Link href="/v4/shop" className="py-6 hover:text-blue">Shop</Link><span className="py-6" aria-hidden="true">/</span>
          <Link href={`/v4/shop/${p.cat}`} className="py-6 hover:text-blue">{collections[p.cat].name}</Link>
        </nav>
        <ProductView key={p.id} v="v4" p={p} />
        <section aria-labelledby="more" className="pt-90 md:pt-130">
          <h2 id="more" className={themes.v4.h2}>Wear it with</h2>
          <ul className="mt-26 grid grid-cols-2 gap-x-12 gap-y-34 md:grid-cols-4 md:gap-x-16">{more.map((x, i) => <Motion as="li" key={x.id} className="mo" style={wait(i * 0.13)}><Tile p={x} /></Motion>)}</ul>
        </section>
      </div>
    </>
  );
}
