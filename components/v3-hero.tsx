"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Right } from "./icons";

const slides = [
  { img: "/images/c-hero.webp", alt: "Model in profile wearing an oversized denim jacket beside a ruined stone arch", tag: "Halaf", title: ["Denim", "Reimagined"], text: ["Timeless fits. Modern attitude.", "Denim crafted for everyday legends."], cta: "Shop Denim", href: "/v3/shop/denim", pos: "object-[44%_50%] desk:object-top", low: true },
  { img: "/images/c-denim.webp", alt: "Dark denim with copper stitching", tag: "Fabric", title: ["Stitched", "To Last"], text: ["Heavy denim, double seams.", "Made to be worn for years."], cta: "See the Fabric", href: "/v3#fabric", pos: "object-center" },
  { img: "/images/c-wall.webp", alt: "HALAF in bronze letters on a sunlit wall", tag: "World", title: ["Clothing", "In Motion"], text: ["Easy shapes, strong lines.", "Clothing that moves with your world."], cta: "Explore", href: "/v3/shop", pos: "object-[50%_62%]" },
];

export function V3Hero() {
  const [i, setI] = useState(0);
  const s = slides[i];
  return (
    <section aria-label="Highlights" className="relative flex min-h-[max(600px,90svh)] flex-col justify-end overflow-hidden bg-[#171c20] desk:block desk:h-547 desk:min-h-0">
      {slides.map((x, n) => (
        <div key={x.img} aria-hidden={n !== i} className={`absolute inset-0 transition-opacity duration-700 ${"low" in x ? "desk:top-2 desk:[mask-image:linear-gradient(180deg,transparent,#000_12%)]" : ""} ${n === i ? "opacity-100" : "opacity-0"}`}>
          <Image src={x.img} alt={n === i ? x.alt : ""} fill priority={n === 0} quality={88} sizes="(min-width:1100px) 100vw, 240vw" className={`object-cover ${x.pos}`} />
        </div>
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(0deg,#0c0c0b_8%,#0c0c0bb3_38%,transparent_62%),linear-gradient(180deg,#0c0c0b99,transparent_18%)] desk:bg-[linear-gradient(90deg,#0e1012e6,#0e101299_18%,transparent_36%),linear-gradient(270deg,#0e0e0e99,transparent_26%)]" />

      <div className="relative z-10 px-20 desk:absolute desk:left-79 desk:top-121 desk:p-0">
        <div key={i} className="rise">
          <p className="font-mono fs-12.5 uppercase leading-none tracking-[.05em] text-bone desk:fs-11.5">[ 0{i + 1} / {s.tag} ]</p>
          <h1 className="mt-18 font-archivo font-extrabold uppercase leading-[.86] stretch-62 tracking-[-.04em] text-bone text-[clamp(66px,20vw,124px)] desk:mt-44 desk:fs-82">{s.title[0]}<br />{s.title[1]}</h1>
          <p className="mt-16 fs-16 leading-[1.28] text-paper/85 tracking-[.012em] desk:mt-8 desk:fs-15.5">{s.text[0]}<br />{s.text[1]}</p>
          <Link href={s.href} className="mt-24 flex h-50 w-full items-center justify-between bg-bone px-20 fs-15 font-medium text-ink transition hover:bg-white sm:w-240 desk:mt-24 desk:h-38 desk:w-174 desk:px-18 desk:fs-14">{s.cta}<Right className="size-19" /></Link>
        </div>
      </div>

      <div className="relative z-10 mx-20 mb-22 mt-26 flex border-b border-ash/40 sm:w-240 desk:absolute desk:left-78 desk:top-476 desk:m-0 desk:w-131">
        {slides.map((x, n) => (
          <button key={x.tag} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} aria-current={n === i} className={`-mb-px flex-1 border-b-2 pb-10 pt-12 text-center fs-13 leading-none transition desk:pb-7 desk:pt-6 desk:fs-11.5 ${n === i ? "border-bone text-paper" : "border-transparent text-ash hover:text-paper"}`}>0{n + 1}</button>
        ))}
      </div>

      <p className="absolute left-1310 top-158 hidden h-134 w-166 whitespace-nowrap pl-29 pt-22 font-mono fs-13.5 uppercase leading-[1.73] tracking-[.24em] desk:block">
        <i className="absolute left-0 top-0 size-17 border-l border-t border-bone/70" />Clothing<br />that moves<br />with your<br />world.<i className="absolute bottom-0 right-0 size-17 border-b border-r border-bone/70" />
      </p>
    </section>
  );
}
