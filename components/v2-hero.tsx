"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cardProducts, rupees } from "@/lib/data";
import { Bag, Cross, Right, UpRight } from "./icons";
import { AddButton } from "./store";

export function V2Hero() {
  const [i, setI] = useState(0);
  const p = cardProducts[i];
  const words = p.long.split(" ");
  return (
    <section aria-label="The Denim Archive" className="relative overflow-hidden desk:h-597">
      <div className="absolute inset-x-0 top-0 h-[118vw] max-h-660 desk:h-full desk:max-h-none">
        <div className="absolute inset-0 desk:-left-135 desk:right-auto desk:w-1536 desk:[mask-image:linear-gradient(90deg,#000_82%,transparent)]"><Image src="/images/b-hero.webp" alt="Model in sunglasses and a washed denim jacket reclining under a stone arch" fill priority quality={88} sizes="(min-width:1100px) 100vw, 220vw" className="object-cover object-[56%_30%] desk:object-[50%_16%]" /></div>
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#0c0c0b,transparent_45%),linear-gradient(180deg,#0c0c0bb3,transparent_22%)] desk:bg-[linear-gradient(90deg,#0d0d0d_4%,#0d0d0dcc_20%,transparent_36%),linear-gradient(270deg,#0d0d0db3,transparent_24%)]" />
      </div>

      <div className="relative px-20 pt-[min(84vw,470px)] desk:static desk:p-0">
        <p className="flex items-center gap-24 font-mono fs-12.5 font-medium uppercase leading-none desk:absolute desk:left-71 desk:top-114 desk:fs-13">
          <span className="border-b border-ash/70 pb-10"><span className="text-ash">[</span> Series 001</span><i className="mb-10 h-px w-80 bg-ash/70" />
        </p>
        <h1 className="mt-18 uppercase text-paper desk:absolute desk:left-69 desk:top-170 desk:mt-0">
          <span className="block font-archivo font-black leading-[.8] stretch-88 tracking-[-.075em] text-[clamp(58px,17.5vw,120px)] desk:fs-99">The</span>
          <span className="-ml-[.04em] block font-archivo font-black leading-[.8] stretch-116 tracking-[-.085em] text-[clamp(68px,20.5vw,142px)] desk:-mt-3 desk:fs-118">Denim</span>
          <em className="block pl-[.05em] font-didone font-medium leading-[.8] tracking-[-.055em] text-bone text-[clamp(64px,19.5vw,136px)] desk:-mt-4 desk:fs-99">Archive</em>
        </h1>
        <p className="mt-24 fs-14 uppercase leading-[1.5] tracking-[.05em] desk:absolute desk:left-72 desk:top-438 desk:mt-0 desk:fs-12.5">A study in denim — raw textures,<br />modern silhouettes, timeless appeal.</p>
        <Link href="/v2/shop" className="mt-24 flex h-50 w-full items-center justify-center gap-14 bg-bone fs-14 font-medium uppercase text-ink transition hover:bg-white sm:w-260 desk:absolute desk:left-73 desk:top-502 desk:mt-0 desk:h-41 desk:w-210 desk:fs-13.25">Explore collection<Right className="size-18" /></Link>
      </div>

      <p className="absolute right-55 top-110 hidden font-mono fs-12 uppercase tracking-[.06em] desk:block">[ Halaf / Est. 2025 ]</p>
      <Cross className="left-1319 top-150 hidden h-33 w-38 desk:block" />

      <div className="relative mx-20 mb-36 mt-36 flex items-center gap-16 sm:max-w-440 desk:static desk:m-0">
        <article aria-live="polite" className="relative flex-1 rounded-[14px] border border-white/20 bg-white/[.07] p-20 backdrop-blur-xl desk:absolute desk:left-1155 desk:top-207 desk:h-310 desk:w-269">
          <div className="flex items-center justify-between font-mono fs-12 leading-none desk:fs-10.5"><span>0{i + 1} / 04</span><Link href={`/v2/product/${p.id}`} aria-label={`View ${p.name}`} className="-m-14 p-14 transition hover:text-white"><UpRight className="size-14" /></Link></div>
          <div key={p.id} className="rise">
            <div className="relative mx-auto mt-14 h-210 desk:mt-8 desk:h-174"><Image src={p.img} alt={p.name} fill sizes="260px" className="object-contain" /></div>
            <p className="mt-18 max-w-[70%] font-mono fs-14 uppercase leading-[1.35] desk:mt-20 desk:fs-12.5">{words.slice(0, 2).join(" ")}<br />{words.slice(2).join(" ")}</p>
            <p className="mt-8 fs-15 font-medium leading-none desk:mt-9 desk:fs-13">{rupees(p.price)}</p>
          </div>
          <AddButton product={p} className="absolute bottom-18 right-16 size-46 bg-white text-ink hover:bg-bone"><Bag className="size-18" /></AddButton>
        </article>
        <div className="flex flex-col font-mono desk:absolute desk:left-1485 desk:top-260 desk:gap-13">
          {cardProducts.map((c, n) => (
            <button key={c.id} onClick={() => setI(n)} aria-label={`Show ${c.name}`} aria-current={n === i} className={`min-h-44 border-b-2 px-6 fs-14 leading-none transition desk:min-h-31 desk:w-22 desk:px-0 desk:fs-13 ${n === i ? "border-bone text-white" : "border-transparent text-ash hover:text-white"}`}>0{n + 1}</button>
          ))}
        </div>
      </div>
      <i className="absolute left-1472 top-537 hidden size-12 border-b border-r border-ash/60 desk:block" />
    </section>
  );
}
