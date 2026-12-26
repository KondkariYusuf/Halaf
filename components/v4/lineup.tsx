"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Left, Right } from "@/components/icons";
import { Motion } from "./motion";
import { catalog, figure, rupees } from "@/lib/data";

/* First piece picks the model, the rest is what else they wear from the shop. */
const outfits = [["vintage-jacket", "wide-fit-denim"], ["heavy-hoodie", "cargo-denim"], ["boxy-tee", "baggy-denim"], ["work-jacket", "washed-loose-jean", "washed-cap"], ["wide-fit-denim"]]
  .map((ids) => ids.map((id) => catalog.v4.find((p) => p.id === id)!));
const looks = outfits.map((o) => o[0]);
/* Two rounds of the five models, so there is always someone waiting off screen on both sides. */
const ring = [...looks, ...looks];
const mod = (a: number, n: number) => ((a % n) + n) % n;

export function Lineup() {
  const [at, setAt] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStopped(true);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const running = seen && !stopped && !hold;
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setAt((a) => a + 1), 2600);
    return () => clearInterval(t);
  }, [running, at]);

  const now = outfits[mod(at, outfits.length)];
  const btn = "grid size-46 place-items-center rounded-full border border-paper transition hover:bg-paper hover:text-ink";
  return (
    <section ref={box} aria-labelledby="lineup-title" aria-roledescription="carousel" className="flex min-h-svh flex-col overflow-hidden pb-24 pt-84 md:pb-28">
      <Motion className="mo"><h1 id="lineup-title" className="px-20 text-center text-[clamp(42px,6.4vw,100px)] font-bold uppercase leading-[.9] tracking-[-.06em]">Worn all week</h1></Motion>

      <div onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} className="lineup relative mt-18 min-h-400 flex-1">
        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center gap-[min(58vw,34svh)] text-[min(34svh,42vw)] font-semibold leading-none md:gap-[36svh]"><i className="not-italic">(</i><i className="not-italic">)</i></span>
        {ring.map((p, k) => {
          const off = mod(k - at + 5, 10) - 5;
          const mid = off === 0;
          return (
            <button
              key={k}
              onClick={() => setAt((a) => a + off)}
              tabIndex={Math.abs(off) <= 1 && !mid ? 0 : -1}
              aria-hidden={Math.abs(off) > 1}
              aria-label={mid ? p.long : `Bring ${p.long} to the front`}
              style={{ "--off": off } as React.CSSProperties}
              className={`absolute bottom-0 left-1/2 aspect-[80/101] h-full origin-bottom transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(.6,.05,.2,1)] [transform:translateX(calc(-50%+var(--off)*var(--gap)))_scale(var(--s))] ${mid ? "z-10 cursor-default [--s:1]" : "[--s:.74]"} ${Math.abs(off) > 2 ? "pointer-events-none opacity-0" : ""}`}
            >
              <Image src={figure(p.id, "pose")} alt="" fill sizes="(min-width:768px) 40vw, 80vw" className={`object-contain object-bottom transition-opacity duration-500 ${mid ? "opacity-0 delay-300" : "opacity-100"}`} />
              <Image src={figure(p.id, "stand")} alt={mid ? `Model standing in the ${p.long}` : ""} fill sizes="(min-width:768px) 40vw, 80vw" className={`object-contain object-bottom transition-opacity duration-500 ${mid ? "opacity-100 delay-300" : "opacity-0"}`} />
            </button>
          );
        })}
      </div>

      <div className="mt-24 flex flex-col items-center justify-between gap-18 px-20 md:flex-row md:px-28">
        <ul aria-label="Pieces in this look" className="flex min-h-54 flex-wrap content-center justify-center gap-x-28 gap-y-4 text-[16px] md:min-h-0 md:justify-start">
          {now.map((p) => (
            <li key={p.id}><Link href={`/v4/product/${p.id}`} className="font-medium underline underline-offset-4 transition hover:text-blue">{p.name}</Link><span className="ml-8 text-blue">{rupees(p.price)}</span></li>
          ))}
        </ul>
        <div className="flex gap-10">
          <button onClick={() => setAt((a) => a - 1)} aria-label="Previous look" className={btn}><Left className="size-18" /></button>
          <button onClick={() => setStopped((s) => !s)} aria-label={stopped ? "Play" : "Pause"} className={btn}>
            <svg viewBox="0 0 24 24" className="size-16" fill="currentColor" aria-hidden="true">{stopped ? <path d="M6 3v18l15-9z" /> : <path d="M5 3h5v18H5zM14 3h5v18h-5z" />}</svg>
          </button>
          <button onClick={() => setAt((a) => a + 1)} aria-label="Next look" className={btn}><Right className="size-18" /></button>
        </div>
      </div>
    </section>
  );
}
