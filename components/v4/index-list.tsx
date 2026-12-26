"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { figure } from "@/lib/data";
import type { Post } from "@/lib/journal";
import { pages } from "@/lib/pages";
import { Book } from "./book";
import { Motion } from "./motion";
import { wait } from "./wait";

const s = "(min-width:1100px) 42vw, 10px";

/* One picture per page, in the same order as `pages`. */
const views = (book: Pick<Post, "topic" | "cover">) => [
  <Image key="shop" src="/images/c-p2.webp" alt="" fill sizes={s} className="object-cover object-[50%_80%]" />,
  <span key="fit" className="absolute inset-0 bg-[linear-gradient(180deg,#efeff0,#cfd1d6)]"><Image src="/images/v4-held.webp" alt="" fill sizes={s} className="object-contain object-bottom" /></span>,
  <span key="look" className="absolute inset-0 bg-blue"><Image src={figure("vintage-jacket", "pose")} alt="" fill sizes={s} className="object-contain object-bottom pt-[12%]" /></span>,
  <span key="journal" className="absolute inset-0 grid place-items-center bg-[#dfe4ee]"><Book post={book} className="w-[52%] rotate-[-5deg]" /></span>,
  <Image key="about" src="/images/v4-portrait.webp" alt="" fill sizes={s} className="object-cover object-top" />,
];

/* The way into the site: page names on the left, a picture on the right that wipes to match. */
export function IndexList({ book }: { book: Pick<Post, "topic" | "cover"> }) {
  const [[now, prev], show] = useState([0, 0]);
  const pick = (i: number) => show(([n, p]) => (n === i ? [n, p] : [i, n]));
  return (
    <section aria-label="Pages" className="grid desk:min-h-svh desk:grid-cols-[1.25fr_1fr]">
      <Motion as="ul" className="flex flex-col justify-center px-20 py-70 md:px-28 desk:py-90">
        {pages.map((p, i) => (
          <li key={p.href} style={wait(i * 0.09)} className="mo border-b border-line first:border-t">
            <Link href={p.href} onMouseEnter={() => pick(i)} onFocus={() => pick(i)} className={`group flex items-baseline justify-between gap-20 py-[clamp(16px,2.5svh,28px)] transition-colors ${now === i ? "desk:text-blue" : ""}`}>
              <span className="text-[clamp(38px,6vw,100px)] font-bold leading-[1] tracking-[-.055em]">{p.label}</span>
              <span className="max-w-260 text-balance text-right text-[14px] leading-[1.35] md:text-[15px]">{p.line}</span>
            </Link>
          </li>
        ))}
      </Motion>
      <div aria-hidden="true" className="relative hidden overflow-hidden desk:block">
        {views(book).map((v, i) => (
          <span key={i} className={`absolute inset-0 block ${i === now ? "wipe-in z-[2]" : i === prev ? "z-[1]" : "invisible"}`}>{v}</span>
        ))}
      </div>
    </section>
  );
}
