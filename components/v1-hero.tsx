"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Cross, UpRight } from "./icons";

const slides = [
  { img: "/images/a-hero.webp", alt: "Oversized washed denim jacket floating under a ring light", kicker: "// Collection 01", title: ["Denim", "Archive"], tm: true, text: ["A study in denim —", "Raw, timeless, reimagined."], cta: "Explore collection", href: "/v1/shop", scene: true },
  { img: "/images/a-button.webp", alt: "Embossed HALAF button on frayed denim", kicker: "// Hardware 02", title: ["Made", "To Fray"], text: ["Embossed metal, raw edges —", "Built to wear in."], cta: "View the series", href: "/v1/shop/denim" },
  { img: "/images/a-room.webp", alt: "Figure walking through a dark gallery of glass panels", kicker: "// Space 03", title: ["Archive", "Room"], text: ["A space for denim —", "Form, process, culture."], cta: "Enter the room", href: "/v1#archive" },
  { img: "/images/a-strip.webp", alt: "Macro of crossing denim seams", kicker: "// Fabric 04", title: ["Raw", "Seams"], text: ["Heavy weight, washed slow —", "Stitched twice."], cta: "Shop by category", href: "/v1#categories" },
];

export function V1Hero() {
  const [i, setI] = useState(0);
  const s = slides[i];
  return (
    <section aria-label="Collections" className="relative flex min-h-[max(620px,92svh)] flex-col justify-end overflow-hidden desk:block desk:h-539 desk:min-h-0">
      {slides.map((x, n) => (
        <div key={x.img} aria-hidden={n !== i} className={`absolute transition-opacity duration-700 ${n === i ? "opacity-100" : "opacity-0"} ${x.scene ? "inset-x-0 top-56 h-[62%] desk:left-98 desk:right-auto desk:top-46 desk:h-493 desk:w-986" : "inset-0"}`}>
          <Image src={x.img} alt={n === i ? x.alt : ""} fill priority={n === 0} quality={88} sizes={x.scene ? "(min-width:1100px) 90vw, 220vw" : "100vw"} className={`object-cover ${x.scene ? "object-[52%_50%] [mask-image:linear-gradient(0deg,transparent,#000_32%)] desk:[mask-image:linear-gradient(90deg,transparent,#000_16%,#000_90%,transparent)]" : "opacity-60"}`} />
        </div>
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(0deg,#0c0c0b_22%,#0c0c0b99_44%,transparent_64%)] desk:bg-[linear-gradient(90deg,#0c0c0bd9,transparent_30%),linear-gradient(0deg,#0c0c0b80,transparent_12%)]" />

      <div className="relative z-10 px-20 pb-24 desk:absolute desk:left-64 desk:top-97 desk:p-0">
        <div key={i} className="rise">
          <p className="font-mono fs-12 uppercase leading-none tracking-[.06em] desk:fs-9.75">{s.kicker}</p>
          <h1 className="mt-16 poster uppercase leading-[.79] text-[#d9cbbd] text-[clamp(96px,31vw,190px)] desk:mt-21 desk:fs-136">
            {s.title[0]}<br />
            <span className="relative">{s.title[1]}{s.tm && <sup className="absolute left-full top-[1.55em] ml-[.25em] font-sans tracking-normal [-webkit-text-stroke:0] text-[.15em] font-medium leading-none">™</sup>}</span>
          </h1>
          <p className="mt-20 font-mono fs-12.5 uppercase leading-[1.55] tracking-[.02em] desk:mt-11 desk:fs-9.75">{s.text[0]}<br />{s.text[1]}</p>
          <Link href={s.href} className="mt-22 flex h-48 w-full items-center justify-center gap-18 border border-bone/80 fs-13 font-medium uppercase transition hover:bg-bone hover:text-ink sm:w-260 desk:mt-23 desk:h-34 desk:w-187 desk:fs-10.25">
            {s.cta}<UpRight className="size-12 desk:size-8" />
          </Link>
        </div>
      </div>

      <div className="relative z-10 mx-20 mb-20 flex justify-between border-b border-line font-mono sm:w-260 desk:absolute desk:left-0 desk:top-478 desk:m-0 desk:w-158 desk:justify-end desk:gap-17">
        {slides.map((x, n) => (
          <button key={x.kicker} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} aria-current={n === i} className={`-mb-px min-w-44 border-b-2 pb-9 pt-14 text-left fs-13 leading-none transition desk:min-w-0 desk:px-5 desk:pb-6 desk:pt-8 desk:fs-9.75 ${n === i ? "border-bone text-paper" : "border-transparent text-ash hover:text-paper"}`}>0{n + 1}</button>
        ))}
      </div>

      <Cross className="left-1071 top-122 hidden h-34 w-36 desk:block" />
      <div className="absolute left-1091 top-181 hidden whitespace-nowrap font-mono fs-9.5 uppercase leading-[1.6] tracking-[.05em] desk:block">
        Denim<br />Archive<br />Collection 01
        <i className="my-12 block h-px w-28 bg-line" />Vol. 01<i className="my-12 block h-px w-28 bg-line" />
        <span className="mt-18 block">19.0760° N<br />72.8777° E</span>
      </div>
    </section>
  );
}
