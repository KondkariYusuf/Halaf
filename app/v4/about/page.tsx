import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Motion } from "@/components/v4/motion";
import { Nav } from "@/components/v4/nav";
import { wait } from "@/components/v4/wait";

export const metadata: Metadata = { title: "About | HALAF", description: "What we make and why." };

export default function About() {
  return (
    <>
      <Nav overHero />
      <section id="hero" className="bg-[#eef0f4] pt-[max(96px,14svh)] text-center">
        <Motion className="px-20">
          <h1 className="text-[clamp(50px,9.6vw,150px)] uppercase leading-[.88] tracking-[-.06em]">
            <span style={wait(0.15)} className="mo mo-script relative z-10 -mb-[.17em] block font-script text-[.92em] normal-case leading-[.92] tracking-normal">All about</span><span style={wait(0.3)} className="mo mo-ink block">Halaf denim</span>
          </h1>
          <p style={wait(1.1)} className="mo mx-auto mt-24 max-w-480 text-balance text-[17px] leading-[1.45]">We make loose denim for every day of the week, and the few things that go with it.</p>
        </Motion>
        <Motion className="mo mt-[max(44px,7svh)]" style={wait(1.3)}>
          <div className="relative aspect-[4/5] sm:aspect-[16/9]"><Image src="/images/v4-hero.webp" alt="A woman in a denim jacket and wide jeans, and a man in a cream tee and black cargo jeans, against a pale blue wall" fill preload quality={88} sizes="(min-width:640px) 100vw, 230vw" className="object-cover object-[8%_50%] sm:object-center" /></div>
        </Motion>
      </section>

      <section aria-labelledby="shape" className="grid gap-34 px-20 pt-90 md:grid-cols-2 md:gap-60 md:px-28 md:pt-140">
        <Motion className="mo relative aspect-[4/5] overflow-hidden md:max-h-[86svh]"><Image src="/images/v4-portrait.webp" alt="Woman in a light denim shirt and jeans on a blue background" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover object-top" /></Motion>
        <Motion className="mo md:self-end" style={wait(0.15)}>
          <h2 id="shape" className="text-[clamp(36px,4.6vw,72px)] font-bold leading-[.96] tracking-[-.055em]">Room to move, built to stay</h2>
          <div className="mt-24 flex max-w-520 flex-col gap-16 text-[17px] leading-[1.55]">
            <p>HALAF starts with the shape. Wide legs, boxy jackets, tees that hang square. Clothes that leave space for the person inside them.</p>
            <p>Then comes the wash. We look for blues and blacks that feel worn in on the first day and keep changing after that.</p>
            <p>The range stays small on purpose. Everything in it goes with everything else.</p>
          </div>
          <Link href="/v4/shop" className="mt-30 inline-block rounded-full bg-paper px-26 py-15 text-[15px] font-medium leading-none text-ink transition hover:bg-blue">See the range</Link>
        </Motion>
      </section>
    </>
  );
}
