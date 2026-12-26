"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Right } from "@/components/icons";
import { Motion } from "./motion";
import { wait } from "./wait";

/* Plays once when it arrives on screen: hands come up, the jeans drop, the hands close on them. */
export function Hands() {
  const stage = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const imgs = [...el.querySelectorAll("img")];
      Promise.race([Promise.all(imgs.map((i) => i.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 2500))]).then(() => setOn(true));
    }, { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const img = "object-contain object-bottom";
  const sizes = "(min-width:1100px) 1080px, 125vw";
  return (
    <Motion as="section" at={0.4} aria-labelledby="hands-title" className="relative flex h-[86svh] min-h-560 md:h-svh md:min-h-600 flex-col items-center overflow-hidden bg-[linear-gradient(180deg,#efeff0,#d3d4d8)] pt-[max(92px,13svh)] text-center">
      <h2 id="hands-title" className="mo px-20 text-[clamp(34px,5.4vw,82px)] font-semibold leading-[1] tracking-[-.055em]">
        <span className="text-[#6f7075]">Denim that feels right</span><br />the moment you hold it
      </h2>
      <p style={wait(0.28)} className="mo mt-16 px-20 text-[16px]">Heavy in the hand, easy on the leg.</p>
      <Link href="/v4/shop/denim" style={wait(0.45)} className="mo mt-18 inline-flex items-center gap-10 rounded-full bg-paper px-24 py-14 text-[15px] font-medium leading-none text-ink transition hover:bg-blue">Shop denim<Right className="size-15" /></Link>
      <div ref={stage} data-on={on} className="catch absolute bottom-0 left-1/2 aspect-[3/2] w-[min(124vw,84svh,1120px)] -ml-[calc(min(124vw,84svh,1120px)/2)]">
        <div className="hands absolute inset-0"><Image src="/images/v4-hands.webp" alt="" fill sizes={sizes} loading="eager" className={img} /></div>
        <div className="jeans absolute inset-0"><Image src="/images/v4-jeans.webp" alt="" fill sizes={sizes} loading="eager" className={img} /></div>
        <div className="held absolute inset-0"><Image src="/images/v4-held.webp" alt="Two hands holding up a folded pair of light blue jeans" fill sizes={sizes} loading="eager" className={img} /></div>
      </div>
    </Motion>
  );
}
