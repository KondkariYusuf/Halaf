import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Motion } from "@/components/v4/motion";
import { wait } from "@/components/v4/wait";
import { Nav } from "@/components/v4/nav";
import { Shelf } from "@/components/v4/shelf";
import { posts } from "@/lib/journal";

export const metadata: Metadata = { title: "About and journal | HALAF", description: "Who we are, and notes on fit, fabric and care." };

export default function Journal() {
  return (
    <>
      <Nav overHero />
      <section id="hero" className="flex min-h-svh flex-col justify-between bg-[#eef0f4] pt-[max(84px,12svh)] text-center">
        <Motion className="px-20">
          <h1 className="text-[clamp(50px,9.6vw,150px)] uppercase leading-[.88] tracking-[-.06em]">
            <span style={wait(0.15)} className="mo mo-script relative z-10 -mb-[.17em] block font-script text-[.92em] normal-case leading-[.92] tracking-normal">All about</span><span style={wait(0.3)} className="mo mo-ink block">Halaf denim</span>
          </h1>
          <p style={wait(1.15)} className="mo mx-auto mt-20 max-w-480 text-balance text-[17px] leading-[1.45]">We make loose denim for every day of the week. This is what we think about while we cut it.</p>
          <a href="#posts" style={wait(1.25)} className="mo mt-20 inline-block rounded-full bg-paper px-26 py-15 text-[15px] font-medium leading-none text-ink transition hover:bg-blue">Read the journal</a>
        </Motion>
        <div className="mt-20"><Shelf delay={1.5} /></div>
      </section>

      <section aria-labelledby="about" className="grid gap-30 px-20 pt-90 md:grid-cols-2 md:gap-60 md:px-28 md:pt-140">
        <Motion className="mo relative aspect-[4/5] overflow-hidden md:max-h-[86svh]"><Image src="/images/v4-portrait.webp" alt="Woman in a light denim shirt and jeans on a blue background" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover object-top" /></Motion>
        <Motion className="mo md:self-end" style={wait(0.15)}>
          <h2 id="about" className="text-[clamp(36px,4.6vw,72px)] font-bold leading-[.96] tracking-[-.055em]">Room to move, built to stay</h2>
          <div className="mt-24 flex max-w-520 flex-col gap-16 text-[17px] leading-[1.55]">
            <p>HALAF starts with the shape. Wide legs, boxy jackets, tees that hang square. Clothes that leave space for the person inside them.</p>
            <p>Then comes the wash. We look for blues and blacks that feel worn in on the first day and keep changing after that.</p>
            <p>The range stays small on purpose. Everything in it goes with everything else.</p>
          </div>
        </Motion>
      </section>

      <section id="posts" aria-labelledby="posts-title" className="scroll-mt-60 px-20 pt-90 md:px-28 md:pt-140">
        <h2 id="posts-title" className="text-[clamp(38px,5.4vw,84px)] font-bold leading-[.95] tracking-[-.055em]">Journal</h2>
        <ul className="mt-26 border-t border-paper">
          {posts.map((p) => (
            <Motion as="li" key={p.slug} className="mo border-b border-line">
              <Link href={`/v4/journal/${p.slug}`} className="group grid gap-x-30 gap-y-6 py-20 transition hover:text-blue md:grid-cols-[1.1fr_1.4fr_auto] md:items-baseline md:py-26">
                <span className="text-[clamp(24px,2.5vw,38px)] font-semibold leading-[1.05] tracking-[-.04em]">{p.title}</span>
                <span className="text-[16px] leading-[1.45] text-ash">{p.intro}</span>
                <span className="text-[14px]">{p.topic}, {p.minutes} min</span>
              </Link>
            </Motion>
          ))}
        </ul>
      </section>
    </>
  );
}
