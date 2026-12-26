import Image from "next/image";
import Link from "next/link";
import { Carousel } from "@/components/carousel";
import { Right, UpRight } from "@/components/icons";
import { AddButton } from "@/components/store";
import { SiteHeader } from "@/components/ui";
import { V3Hero } from "@/components/v3-hero";
import { categories, rupees, homeSeries } from "@/lib/data";

const cols = ["desk:left-367 desk:w-230", "desk:left-597 desk:w-226", "desk:left-823 desk:w-241", "desk:left-1064 desk:w-227", "desk:left-1291 desk:w-245"];
const pics = ["desk:ml-58 desk:w-57", "desk:ml-34 desk:w-80", "desk:ml-38 desk:w-86", "desk:ml-34 desk:w-91", "desk:ml-26 desk:w-73"];

export function V3Home() {
  return (
      <div id="top" className="v3 grain bg-ink font-round">
        <SiteHeader v="v3" />

        <main>
          <V3Hero />

          <section id="collections" aria-labelledby="col-title" className="relative overflow-hidden border-y border-line bg-[linear-gradient(90deg,#0c0c0b,#191817)] py-26 desk:h-107 desk:py-0">
            <i aria-hidden="true" className="absolute left-170 top-22 hidden h-160 w-150 rotate-[-17deg] skew-x-[14deg] rounded-tr-[18px] border-r border-t border-white/10 bg-[linear-gradient(200deg,#ffffff0d,transparent_60%)] desk:block" />
            <h2 id="col-title" className="relative flex items-end justify-between px-20 fs-15 uppercase leading-[1.38] tracking-[.28em] desk:absolute desk:left-58 desk:top-37 desk:w-247 desk:p-0 desk:fs-13.75">Explore<br />collections<UpRight className="size-14 desk:size-12" /></h2>
            <ul className="no-bar mt-20 flex overflow-x-auto px-6 desk:static desk:m-0 desk:block desk:p-0">
              {categories.map((c, i) => (
                <li key={c.name} className={`w-126 shrink-0 border-l border-line first:border-l-0 desk:absolute desk:top-21 desk:h-65 desk:first:border-l ${cols[i]}`}>
                  <Link href={`/v3/shop/${c.slug}`} className="group flex h-full flex-col items-center gap-12 fs-14 desk:flex-row desk:gap-23 desk:fs-13.5">
                    <span className={`relative w-full desk:shrink-0 ${pics[i]} ${c.name === "Accessories" ? "my-13 h-54 desk:my-0 desk:h-50" : "h-80 desk:h-79"}`}><Image src={c.img} alt="" fill sizes="140px" className="object-contain transition duration-300 group-hover:-translate-y-3" /></span>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <div className="desk:flex desk:h-370">
            <section id="fabric" aria-labelledby="fabric-title" className="relative flex min-h-400 items-end overflow-hidden p-20 pb-36 desk:block desk:h-full desk:min-h-0 desk:w-477 desk:p-0">
              <Image src="/images/c-denim.webp" alt="" fill sizes="(min-width:1100px) 31vw, 130vw" className="object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,#0c0c0bcc,transparent_80%)] desk:bg-[linear-gradient(60deg,#0c0c0ba6,transparent_70%)]" />
              <div className="relative desk:absolute desk:left-55 desk:top-124">
                <h2 id="fabric-title" className="whitespace-nowrap font-logo uppercase leading-[1.2] tracking-[.12em] text-paper text-[clamp(22px,6.6vw,32px)] desk:fs-25"><span className="text-[.8em]">The</span><br /><b className="font-bold tracking-[.27em] desk:ml-5">Halaf</b><span className="ml-[.18em] font-light tracking-[.24em]">Denim</span></h2>
                <p className="mt-14 fs-15 leading-[1.4] text-paper/85 desk:mt-16 desk:pl-7 desk:fs-13.25">Premium denim with a modern cut.<br />Built for comfort, styled for impact.</p>
                <Link href="/v3/shop/denim" aria-label="Shop the denim range" className="mt-20 grid h-44 w-60 place-items-center border border-bone/80 transition hover:bg-bone hover:text-ink desk:ml-8 desk:mt-25 desk:h-29 desk:w-41"><Right className="size-16 desk:size-14" /></Link>
              </div>
            </section>

            <section id="denim" aria-label="Shop denim" className="relative border-line bg-[linear-gradient(180deg,#141413,#1c1b1a)] py-44 desk:h-full desk:w-660 desk:border-l desk:py-0">
              <h2 className="px-20 text-[26px] font-medium leading-none text-bone desk:sr-only">Denim</h2>
              <Carousel
                label="Denim products"
                track="mt-30 gap-14 scroll-px-20 px-20 desk:absolute desk:left-62 desk:top-20 desk:mt-0 desk:w-534 desk:gap-18 desk:scroll-px-0 desk:px-0"
                arrow="absolute size-44 desk:size-23"
                prev="right-76 top-34 desk:left-24 desk:right-auto desk:top-146"
                next="right-20 top-34 desk:left-616 desk:right-auto desk:top-146"
              >
                {homeSeries("v3").map((p) => (
                  <li key={p.id} className="w-[62vw] max-w-280 shrink-0 snap-start sm:w-250 desk:w-166">
                    <Link href={`/v3/product/${p.id}`} className="group relative block aspect-[166/241] overflow-hidden rounded-[10px] bg-[linear-gradient(180deg,#8d857c,#a79f96)]">
                      <Image src={p.img} alt={p.name} fill sizes="(min-width:1100px) 12vw, 280px" className={`transition duration-500 group-hover:scale-[1.04] ${p.cutout ? "object-contain p-16" : "object-cover"}`} />
                    </Link>
                    <div className="flex items-center justify-between pl-4 pt-12 desk:pl-9 desk:pr-8 desk:pt-8">
                      <p className="fs-15 leading-[1.55] desk:whitespace-nowrap desk:fs-13.75">{p.name}<br />{rupees(p.price)}</p>
                      <AddButton product={p} className="size-44 border border-bone/70 hover:bg-bone hover:text-ink desk:size-23" />
                    </div>
                  </li>
                ))}
              </Carousel>
            </section>

            <div className="relative aspect-square max-h-520 w-full overflow-hidden rounded-t-[24px] desk:aspect-auto desk:h-full desk:max-h-none desk:flex-1 desk:rounded-l-[24px] desk:rounded-tr-none">
              <Image src="/images/c-wall.webp" alt="HALAF in raised bronze letters on a sunlit plaster wall" fill sizes="(min-width:1100px) 26vw, 100vw" className="object-cover" />
            </div>
          </div>
        </main>
      </div>
  );
}
