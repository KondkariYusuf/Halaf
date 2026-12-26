import Link from "next/link";
import { Right } from "@/components/icons";
import { Hands } from "@/components/v4/hands";
import { Hero } from "@/components/v4/hero";
import { Lineup } from "@/components/v4/lineup";
import { Motion } from "@/components/v4/motion";
import { wait } from "@/components/v4/wait";
import { Nav } from "@/components/v4/nav";
import { Shelf } from "@/components/v4/shelf";
import { Tile } from "@/components/v4/tile";
import { catalog } from "@/lib/data";

export default function Home() {
  const picks = ["cargo-denim", "vintage-jacket", "baggy-denim", "boxy-tee"].map((id) => catalog.v4.find((p) => p.id === id)!);
  const more = "inline-flex items-center gap-10 whitespace-nowrap py-12 text-[15px] underline underline-offset-4 transition hover:text-blue";
  return (
    <>
      <Nav overHero />
      <Hero />
      <Hands />
      <Lineup />

      <section aria-labelledby="picks" className="px-20 pt-100 md:px-28 md:pt-150">
        <Motion className="mo flex flex-wrap items-end justify-between gap-x-30">
          <h2 id="picks" className="text-[clamp(38px,5.4vw,84px)] font-bold leading-[.95] tracking-[-.055em]">Start with these</h2>
          <Link href="/v4/shop" className={more}>Shop all<Right className="size-15" /></Link>
        </Motion>
        <ul className="mt-26 grid grid-cols-2 gap-x-12 gap-y-34 md:mt-36 md:grid-cols-4 md:gap-x-16">
          {picks.map((p, i) => <Motion as="li" key={p.id} className="mo" style={wait(i * 0.13)}><Tile p={p} /></Motion>)}
        </ul>
      </section>

      <section aria-labelledby="journal" className="-mb-100 pt-100 text-center md:-mb-140 md:pt-150">
        <Motion at={0.4}>
        <h2 id="journal" className="px-20 text-[clamp(40px,6.6vw,104px)] uppercase leading-[.9] tracking-[-.055em]">
          <span className="mo mo-script relative z-10 -mb-[.16em] block font-script text-[.95em] normal-case leading-[.9] tracking-normal">Read the</span><span style={wait(0.18)} className="mo mo-ink block">Halaf journal</span>
        </h2>
        <Link href="/v4/journal" style={wait(0.8)} className={`mo mt-8 ${more}`}>About us and every post<Right className="size-15" /></Link>
        </Motion>
        <div className="mt-16"><Shelf delay={0.7} /></div>
      </section>
    </>
  );
}
