import Image from "next/image";
import Link from "next/link";
import { DownRight, Right } from "@/components/icons";
import { SiteHeader } from "@/components/ui";
import { V2Hero } from "@/components/v2-hero";

const cats = [
  { name: "Denim", n: "12", x: "desk:left-328", w: "desk:w-118" }, { name: "T-Shirts", n: "08", x: "desk:left-599", w: "desk:w-112" },
  { name: "Hoodies", n: "06", x: "desk:left-860", w: "desk:w-146" }, { name: "Jackets", n: "07", x: "desk:left-1163", w: "desk:w-131" },
];
const Corner = ({ className }: { className: string }) => <i aria-hidden="true" className={`absolute size-17 border-ash/60 ${className}`} />;

export function V2Home() {
  return (
      <div id="top" className="v2 grain bg-ink">
        <SiteHeader v="v2" />

        <main>
          <V2Hero />

          <section id="collections" aria-labelledby="col-title" className="relative border-y border-line bg-[linear-gradient(90deg,#111110,#171513_90%,#241f1b)] px-20 py-32 desk:h-110 desk:p-0">
            <h2 id="col-title" className="flex items-end justify-between fs-15 uppercase leading-[1.35] tracking-[.28em] desk:absolute desk:left-61 desk:top-33 desk:w-210 desk:fs-15">Explore<br />collections<DownRight className="size-16 desk:size-13" /></h2>
            <ul className="mt-22 grid grid-cols-2 gap-x-14 gap-y-22 sm:grid-cols-4 desk:static desk:mt-0 desk:block">
              {cats.map((c, i) => (
                <li key={c.name} className={`desk:absolute desk:top-16 ${c.x}`}>
                  <Link href={`/v2/shop/${c.name.toLowerCase()}`} className="group block desk:flex desk:items-center desk:gap-22">
                    <span className={`relative block aspect-[3/2] overflow-hidden rounded-[8px] border border-line desk:aspect-auto desk:h-77 ${c.w}`}><Image src={`/images/b-cat${i + 1}.webp`} alt="" fill sizes="(min-width:1100px) 11vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" /></span>
                    <span className="mt-10 block fs-14 font-medium uppercase leading-[1.25] desk:mt-0 desk:fs-13">{c.name}<br /><span className="whitespace-nowrap font-mono fs-12 font-normal text-ash desk:fs-10.5">[ {c.n} styles ]</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <div className="grid desk:h-317 desk:grid-cols-[calc(var(--spacing)*466)_calc(var(--spacing)*588)_1fr]">
            <div className="relative aspect-[3/2] overflow-hidden desk:aspect-auto">
              <Image src="/images/b-label.webp" alt="HALAF label stitched onto dark washed denim" fill sizes="(min-width:1100px) 31vw, 100vw" className="object-cover" />
              <Corner className="bottom-26 left-40 border-b border-l" />
            </div>

            <section id="story" aria-labelledby="story-title" className="relative min-h-470 overflow-hidden border-line px-20 pt-44 sm:min-h-420 desk:min-h-0 desk:border-l desk:p-0">
              <div className="absolute inset-x-0 bottom-0 h-250 desk:h-full"><Image src="/images/b-mount.webp" alt="" fill sizes="(min-width:1100px) 39vw, 100vw" className="object-cover object-bottom" /></div>
              <div className="absolute inset-0 bg-[linear-gradient(180deg,#0f0f0f_48%,transparent_70%)]" />
              <div className="relative sm:flex sm:justify-between sm:gap-30 desk:static desk:block">
                <div className="desk:absolute desk:left-43 desk:top-38">
                  <p className="flex items-center gap-12 fs-13 uppercase leading-none desk:fs-12">The story<i className="h-px w-39 bg-ash/70" /></p>
                  <h2 id="story-title" className="mt-20 whitespace-nowrap font-archivo font-extrabold uppercase leading-[.9] stretch-65 tracking-[-.02em] [word-spacing:.06em] text-[clamp(58px,17vw,84px)] desk:mt-22 desk:fs-61">Built<br />to last <i className="inline-block h-[.09em] w-[.68em] -translate-y-[.28em] bg-paper" /></h2>
                </div>
                <div className="mt-22 desk:absolute desk:left-375 desk:top-81 desk:mt-0">
                  <p className="fs-15 leading-[1.5] desk:whitespace-nowrap desk:fs-13">Clothing that carries<br />the character of the past<br />and the vision of the future.</p>
                  <Link href="/v2/shop" className="mt-14 inline-flex items-center gap-10 py-10 fs-14 font-semibold uppercase desk:mt-20 desk:py-0 desk:fs-13"><span className="border-b border-paper pb-1">Our story</span><Right className="size-14" /></Link>
                </div>
              </div>
            </section>

            <div className="relative flex overflow-hidden bg-[linear-gradient(150deg,#121211_30%,#2c2622_60%,#141312)]">
              <div className="perfs ml-14 w-13 shrink-0 opacity-90 desk:ml-24" />
              <div className="relative ml-8 aspect-[4/5] w-[52%] max-w-340 shrink-0 bg-[#d8cdc0] desk:aspect-auto desk:h-full desk:w-250"><Image src="/images/b-back.webp" alt="Back view of the washed denim jacket with cross stitch" fill sizes="(min-width:1100px) 17vw, 55vw" className="object-cover object-top" /></div>
              <div className="perfs ml-4 w-13 shrink-0 opacity-50" />
              <p className="my-auto ml-18 font-mono fs-13 uppercase leading-[1.75] tracking-[.06em] desk:absolute desk:left-351 desk:top-91 desk:m-0 desk:fs-12.75">Vintage<br />Streetwear<br />Futuristic<br />Essentials<i className="mt-12 block h-px w-16 bg-paper" /></p>
              <Corner className="right-49 top-11 border-r border-t" /><Corner className="bottom-11 right-49 border-b border-r" />
            </div>
          </div>
        </main>
      </div>
  );
}
