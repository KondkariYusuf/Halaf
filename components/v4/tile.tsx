"use client";
import Image from "next/image";
import Link from "next/link";
import type { PointerEvent } from "react";
import { categories, figure, rupees, type Product } from "@/lib/data";

/* Product shot first. Hover shows it worn, wiped in from the left on blue, with a "view more" dot that follows the pointer. */
export function Tile({ p, wide = false }: { p: Product; wide?: boolean }) {
  const follow = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <Link href={`/v4/product/${p.id}`} className="group flex h-full flex-col">
      <span onPointerMove={follow} className={`relative block overflow-hidden bg-[#dddad4] transition-colors duration-300 delay-[420ms] [@media(hover:hover)]:group-hover:bg-white [@media(hover:hover)]:group-hover:delay-0 ${wide ? "aspect-[4/5] md:aspect-auto md:min-h-0 md:flex-1" : "aspect-[4/5]"}`}>
        <Image src={p.img} alt="" fill sizes={wide ? "(min-width:768px) 50vw, 50vw" : "(min-width:768px) 25vw, 50vw"} className={p.cutout ? "object-contain p-[10%]" : "object-cover object-[50%_70%]"} />
        <span className="absolute inset-0 bg-blue transition-[clip-path] duration-[420ms] ease-[cubic-bezier(.65,.05,.3,1)] [clip-path:inset(0_100%_0_0)] [@media(hover:hover)]:group-hover:[clip-path:inset(0)] group-focus-visible:[clip-path:inset(0)]">
          <Image src={figure(p.id, "pose")} alt="" fill sizes={wide ? "50vw" : "25vw"} className="object-contain object-bottom px-[4%] pt-[8%]" />
        </span>
        <span aria-hidden="true" className="pointer-events-none absolute left-[var(--x,50%)] top-[var(--y,50%)] hidden size-84 -translate-x-1/2 -translate-y-1/2 scale-0 place-items-center rounded-full bg-ink text-center text-[13px] font-medium leading-[1.15] text-blue transition-[scale,left,top] duration-[300ms,140ms,140ms] ease-out group-hover:scale-100 [@media(hover:hover)]:grid">View<br />more</span>
      </span>
      <span className="mt-10 flex justify-between gap-12 text-[15px] font-medium leading-[1.3]"><span>{p.name}</span><span className="text-blue transition-colors group-hover:text-paper">{rupees(p.price)}</span></span>
      <span className="mt-3 text-[13px] text-ash">{categories.find((c) => c.slug === p.cat)?.name}</span>
    </Link>
  );
}
