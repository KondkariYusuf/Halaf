import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Right } from "@/components/icons";
import { Hands } from "@/components/v4/hands";
import { Motion } from "@/components/v4/motion";
import { Nav } from "@/components/v4/nav";
import { wait } from "@/components/v4/wait";
import { catalog, figure, rupees } from "@/lib/data";

export const metadata: Metadata = { title: "Fit guide | HALAF", description: "Baggy, cargo, wide and loose jeans, side by side." };

export default function Fit() {
  const jeans = catalog.v4.filter((p) => p.cat === "denim");
  return (
    <>
      <Nav />
      <Hands />
      <section aria-labelledby="fits" className="px-20 pt-90 md:px-28 md:pt-130">
        <Motion className="mo flex flex-wrap items-end justify-between gap-x-60 gap-y-14">
          <h2 id="fits" className="text-[clamp(38px,5.4vw,84px)] font-bold leading-[.95] tracking-[-.055em]">Find your shape</h2>
          <p className="max-w-360 text-balance text-[16px] leading-[1.45]">All four are loose. What changes is where the room is.</p>
        </Motion>
        <ul className="mt-34 grid grid-cols-2 gap-x-12 gap-y-44 md:mt-50 desk:grid-cols-4 desk:gap-x-20">
          {jeans.map((p, i) => (
            <Motion as="li" key={p.id} className="mo" style={wait(i * 0.13)}>
              <Link href={`/v4/product/${p.id}`} className="group block">
                <span className="relative block aspect-[4/6] overflow-hidden bg-[#e4e2dc]"><Image src={figure(p.id, "stand")} alt={`Model standing in ${p.name}`} fill sizes="(min-width:1100px) 25vw, 50vw" className="object-contain object-bottom pt-[8%] transition duration-500 group-hover:scale-[1.03] [transform-origin:50%_100%]" /></span>
                <span className="mt-14 flex flex-wrap justify-between gap-x-12 text-[18px] font-semibold tracking-[-.02em]"><span className="group-hover:text-blue">{p.name}</span><span className="font-medium text-blue">{rupees(p.price)}</span></span>
                <span className="mt-6 block max-w-320 text-[15px] leading-[1.45] text-ash">{p.blurb}</span>
              </Link>
            </Motion>
          ))}
        </ul>
        <p className="mt-50 text-center"><Link href="/v4/journal/pick-a-fit" className="inline-flex items-center gap-10 py-12 text-[15px] underline underline-offset-4 transition hover:text-blue">Read how to choose between them<Right className="size-15" /></Link></p>
      </section>
    </>
  );
}
