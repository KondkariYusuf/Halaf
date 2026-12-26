"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Right } from "@/components/icons";
import { Motion } from "./motion";
import { wait } from "./wait";

/* The photo starts on half the screen. Scrolling uncovers the rest of it, over the text. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const room = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, (window.scrollY - el.offsetTop) / (room * 0.86)));
      el.style.setProperty("--p", p.toFixed(4));
      el.dataset.full = String(p > 0.9);
    };
    const ask = () => { raf ||= requestAnimationFrame(paint); };
    paint();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", ask); window.removeEventListener("resize", ask); };
  }, []);

  return (
    <section id="hero" ref={ref} data-full="false" aria-label="Denim, worn loose" className="group relative h-[210svh]">
      <div className="sticky top-0 h-svh min-h-560 overflow-hidden">
        <Motion className="absolute inset-x-0 bottom-0 flex h-[44%] flex-col items-center justify-center px-20 text-center split:inset-y-0 split:left-1/2 split:right-0 split:h-full split:pt-40">
          <h1 className="mo text-[clamp(46px,13.4vw,74px)] font-bold uppercase leading-[.9] tracking-[-.055em] split:text-[clamp(52px,min(6.7vw,12svh),132px)]">Denim,<br />worn loose</h1>
          <Image src="/images/v4-portrait.webp" alt="Woman in a light denim shirt and jeans on a blue background" width={1086} height={1448} sizes="22vw" style={wait(0.2)} className="mo mt-[4.5svh] hidden h-[38svh] w-auto split:block" />
          <p style={wait(0.38)} className="mo mt-14 max-w-300 text-[15px] leading-[1.42] split:mt-[2.6svh]">Wide legs, boxy jackets and washes that already feel like yours.</p>
          <Link href="/v4/shop" style={wait(0.5)} className="mo mt-6 inline-flex items-center gap-10 py-12 text-[15px] underline underline-offset-4 transition hover:text-blue split:mt-[1.6svh]">Shop the collection<Right className="size-15" /></Link>
        </Motion>

        <div className="reveal absolute inset-0 z-10">
          <Image src="/images/v4-hero.webp" alt="A woman in a denim jacket and wide jeans, and a man in a cream tee and black cargo jeans, against a pale blue wall" fill preload fetchPriority="high" quality={88} sizes="(min-aspect-ratio:6/5) 100vw, 240vw" className="object-cover object-[9%_50%] md:object-[3%_50%]" />
          <Link href="/v4/shop" tabIndex={-1} aria-hidden="true" className="absolute bottom-36 left-1/2 -translate-x-1/2 translate-y-10 rounded-full bg-paper px-26 py-15 text-[15px] font-medium text-ink opacity-0 transition duration-500 pointer-events-none hover:bg-blue group-data-[full=true]:pointer-events-auto group-data-[full=true]:translate-y-0 group-data-[full=true]:opacity-100">Shop the collection</Link>
        </div>
      </div>
    </section>
  );
}
