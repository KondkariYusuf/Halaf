import Image from "next/image";
import Link from "next/link";
import { Carousel } from "@/components/carousel";
import { Cross, Globe, UpRight } from "@/components/icons";
import { AddButton } from "@/components/store";
import { Logo, SiteHeader } from "@/components/ui";
import { V1Hero } from "@/components/v1-hero";
import { categories, rupees, homeSeries } from "@/lib/data";


export function V1Home() {
  return (
      <div id="top" className="v1 grain bg-ink">
        <SiteHeader v="v1" />

        <main>
          <V1Hero />

          <section id="categories" aria-label="Categories" className="relative border-y border-line desk:flex desk:h-94">
            <div className="relative hidden w-187 border-r border-line desk:block"><Image src="/images/a-strip.webp" alt="" fill sizes="16vw" className="object-cover" /></div>
            <h2 className="px-20 pt-24 font-mono fs-12.5 uppercase leading-[1.55] tracking-[.04em] desk:flex desk:w-125 desk:items-center desk:p-0 desk:pl-25 desk:fs-9.75"><span>Categories <br className="hidden desk:block" />/ Explore</span></h2>
            <ul className="no-bar flex overflow-x-auto px-6 py-20 desk:w-741 desk:p-0">
              {categories.map((c) => (
                <li key={c.name} className="relative w-126 shrink-0 before:absolute before:inset-y-10 before:left-0 before:w-px before:bg-line first:before:hidden desk:w-148.5 desk:before:inset-y-18 desk:first:before:block">
                  <Link href={`/v1/shop/${c.slug}`} className="group flex h-full flex-col items-center justify-end gap-12 fs-12 font-mono uppercase tracking-[.05em] desk:gap-5 desk:pb-14 desk:fs-9">
                    <span className={`relative w-full ${c.name === "Accessories" ? "my-14 h-50 desk:my-9 desk:h-31" : "h-78 desk:h-50"}`}><Image src={c.img} alt="" fill sizes="140px" className="object-contain grayscale-[.35] transition duration-300 group-hover:-translate-y-3 group-hover:grayscale-0" /></span>
                    <span className="leading-none">{c.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Cross className="left-1091 top-20 hidden h-40 w-16 desk:block" />
          </section>

          <section id="featured" aria-labelledby="featured-title" className="relative py-44 desk:h-284 desk:py-0">
            <div className="px-20 desk:absolute desk:left-59 desk:top-35 desk:p-0">
              <p className="fs-13 uppercase desk:fs-10.25">Featured series</p>
              <h2 id="featured-title" className="mt-18 uppercase leading-[1.08] text-bone fs-46 desk:mt-15 desk:fs-29.5">
                <span className="font-extralight">The</span><br /><em className="font-didone">Utility</em><br /><b className="font-bold">Denim</b>
              </h2>
              <p className="mt-14 fs-15 leading-[1.4] desk:mt-18 desk:fs-10.5">Functional silhouettes.<br />Refined for the everyday.</p>
              <Link href="/v1/shop/denim" className="mt-20 inline-flex items-center gap-14 py-8 fs-13 uppercase desk:mt-27 desk:py-0 desk:fs-10.25"><span className="border-b border-ash pb-3">View series</span><UpRight className="size-11 desk:size-8" /></Link>
            </div>
            <Carousel
              label="Utility denim products"
              track="mt-30 gap-14 scroll-px-20 px-20 desk:absolute desk:left-260 desk:top-19 desk:mt-0 desk:w-660 desk:gap-18 desk:scroll-px-0 desk:px-0"
              arrow="absolute size-44 desk:size-23"
              prev="right-76 top-44 desk:left-219 desk:right-auto desk:top-124"
              next="right-20 top-44 desk:left-920 desk:right-auto desk:top-124"
            >
              {homeSeries("v1").map((p, i) => (
                <li key={p.id} className="w-[72vw] max-w-320 shrink-0 snap-start sm:w-300 desk:w-208">
                  <Link href={`/v1/product/${p.id}`} className="group relative block aspect-square overflow-hidden rounded-[8px] border border-line bg-[radial-gradient(circle_at_50%_60%,#3a332c,#15120f_75%)] desk:aspect-auto desk:h-199">
                    <Image src={p.img} alt={p.name} fill sizes="(min-width:1100px) 18vw, 320px" className={`transition duration-500 group-hover:scale-[1.04] ${p.cutout ? "object-contain p-34" : "object-cover"}`} />
                    <span className="absolute left-14 top-14 font-mono fs-12 leading-none desk:left-10 desk:top-9 desk:fs-9.5">0{i + 1} /</span>
                  </Link>
                  <div className="flex items-center justify-between px-4 pt-12 desk:pr-7 desk:pt-9">
                    <p className="fs-14 uppercase leading-[1.55] desk:fs-10.25">{p.name}<br /><span className="font-medium">{rupees(p.price)}</span></p>
                    <AddButton product={p} className="size-44 border border-bone/70 hover:bg-bone hover:text-ink desk:size-23" />
                  </div>
                </li>
              ))}
            </Carousel>
            <div className="relative mx-20 mt-44 aspect-[4/3] overflow-hidden border border-line sm:aspect-[2/1] desk:absolute desk:left-961 desk:top-0 desk:m-0 desk:aspect-auto desk:h-284 desk:w-238 desk:border-y-0 desk:border-r-0">
              <Image src="/images/a-button.webp" alt="Embossed HALAF metal button on frayed denim" fill sizes="(min-width:1100px) 20vw, 100vw" className="object-cover" />
            </div>
          </section>

          <section id="archive" aria-labelledby="archive-title" className="relative border-t border-line desk:h-325">
            <div className="relative h-[68vw] max-h-460 overflow-hidden desk:absolute desk:left-0 desk:top-0 desk:h-393 desk:max-h-none desk:w-1120">
              <Image src="/images/a-room.webp" alt="Silhouette walking through a dark gallery of glowing glass panels" fill sizes="(min-width:1100px) 84vw, 180vw" className="object-cover object-left-top desk:object-[0_38%] [mask-image:linear-gradient(0deg,transparent,#000_25%)] desk:[mask-image:linear-gradient(90deg,#000_78%,transparent)]" />
            </div>
            <div className="relative px-20 pb-44 pt-10 desk:absolute desk:left-965 desk:top-49 desk:w-194 desk:p-0">
              <h2 id="archive-title" className="uppercase text-[#d9cbbd]">
                <span className="block font-archivo font-medium leading-none stretch-85 fs-34 desk:fs-26">The</span>
                <span className="block whitespace-nowrap poster leading-[.86] text-[clamp(72px,22vw,120px)] desk:mt-3 desk:fs-63">Archive Room</span>
              </h2>
              <p className="mt-16 max-w-360 fs-15 leading-[1.4] desk:mt-8 desk:fs-10.25">A curatorial space for our continuous exploration of denim, form, and culture.</p>
              <ul className="mt-20 desk:mt-9 [&>li:last-child_span]:border-b-0">
                {["Collections", "Campaigns", "Process", "Journal"].map((t, i) => (
                  <li key={t}>
                    <Link href={i === 0 ? "/v1/shop" : "/v1#featured"} className="group flex gap-24 font-mono fs-13 uppercase desk:gap-20 desk:fs-9.75">
                      <span className="flex h-52 items-center border-b border-line desk:h-31">[0{i + 1}]</span>
                      <span className="flex h-52 flex-1 items-center justify-between border-b border-line desk:h-31">{t}<UpRight className="size-12 transition group-hover:translate-x-2 group-hover:-translate-y-2 desk:size-8" /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </main>

        <footer className="relative flex flex-wrap items-center justify-between gap-x-24 gap-y-20 border-t border-line px-20 py-28 font-mono fs-12 uppercase desk:h-69 desk:p-0 desk:fs-9.75">
          <Logo v="v1" className="fs-19 desk:absolute desk:left-50 desk:fs-14" />
          <span className="desk:absolute desk:left-166">Est. 2024</span>
          <Globe className="hidden size-21 text-bone desk:absolute desk:left-457 desk:block" />
          <i className="absolute left-508 hidden h-px w-87 bg-ash/60 desk:block" />
          <span className="font-sans desk:absolute desk:left-621 desk:fs-10.25">Denim / Culture / Archive</span>
          <span aria-hidden="true" className="barcode h-22 w-90 desk:absolute desk:left-1064 desk:h-20 desk:w-88" />
        </footer>
      </div>
  );
}
