import type { Metadata } from "next";
import Link from "next/link";
import { Motion } from "@/components/v4/motion";
import { wait } from "@/components/v4/wait";
import { Nav } from "@/components/v4/nav";
import { Shelf } from "@/components/v4/shelf";
import { posts } from "@/lib/journal";

export const metadata: Metadata = { title: "Journal | HALAF", description: "Notes on fit, fabric and care." };

export default function Journal() {
  return (
    <>
      <Nav overHero />
      <section id="hero" className="flex min-h-svh flex-col justify-between bg-[#eef0f4] pt-[max(84px,12svh)] text-center">
        <Motion className="px-20">
          <h1 className="text-[clamp(50px,9.6vw,150px)] uppercase leading-[.88] tracking-[-.06em]">
            <span style={wait(0.15)} className="mo mo-script relative z-10 -mb-[.17em] block font-script text-[.92em] normal-case leading-[.92] tracking-normal">Read the</span><span style={wait(0.3)} className="mo mo-ink block">Halaf journal</span>
          </h1>
          <p style={wait(1.15)} className="mo mx-auto mt-20 max-w-480 text-balance text-[17px] leading-[1.45]">Notes on fit, fabric and care. Pick a cover to start reading.</p>
          <a href="#posts" style={wait(1.25)} className="mo mt-20 inline-block rounded-full bg-paper px-26 py-15 text-[15px] font-medium leading-none text-ink transition hover:bg-blue">See every post</a>
        </Motion>
        <div className="mt-20"><Shelf delay={1.5} /></div>
      </section>

      <section id="posts" aria-labelledby="posts-title" className="scroll-mt-60 px-20 pt-90 md:px-28 md:pt-140">
        <h2 id="posts-title" className="text-[clamp(38px,5.4vw,84px)] font-bold leading-[.95] tracking-[-.055em]">Every post</h2>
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
