"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { isCutout, rupees, type Product, type V } from "@/lib/data";
import { themes } from "@/lib/theme";
import { useStore } from "./store";

export function ProductView({ v, p }: { v: V; p: Product }) {
  const t = themes[v];
  const { add } = useStore();
  const single = p.sizes.length === 1;
  const [shot, setShot] = useState(0);
  const [size, setSize] = useState(single ? p.sizes[0] : "");
  const [missing, setMissing] = useState(false);
  const [added, setAdded] = useState(false);
  const sizes = useRef<HTMLFieldSetElement>(null);
  const src = p.gallery[shot];

  const submit = () => {
    if (!size) {
      setMissing(true);
      sizes.current?.querySelector("input")?.focus();
      return;
    }
    add(p, size);
    setAdded(true);
  };

  return (
    <div className="mt-14 grid gap-30 desk:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] desk:gap-[5vw]">
      <div className="self-start desk:flex desk:flex-row-reverse desk:gap-14">
        <div className={`relative flex-1 overflow-hidden ${t.stage}`}>
          <Image key={src} src={src} alt={p.long} fill priority quality={88} sizes="(min-width:1100px) 48vw, 100vw" className={`rise ${isCutout(src) ? "object-contain p-[9%]" : "object-cover object-[50%_82%]"}`} />
        </div>
        {p.gallery.length > 1 && (
          <ul className="mt-10 flex gap-10 desk:mt-0 desk:flex-col">
            {p.gallery.map((g, i) => (
              <li key={g}>
                <button onClick={() => setShot(i)} aria-label={`Show photo ${i + 1}`} aria-current={i === shot} className={`relative block size-72 overflow-hidden rounded-[8px] border bg-coal transition ${i === shot ? "border-bone" : "border-line opacity-70 hover:opacity-100"}`}>
                  <Image src={g} alt="" fill sizes="72px" className={isCutout(g) ? "object-contain p-6" : "object-cover"} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="max-w-560">
        <h1 className={t.h2.replace(/text-\[clamp[^\]]+\]/, "text-[clamp(46px,5vw,80px)]")}>{p.long}</h1>
        <p className="mt-16 text-[22px] font-medium leading-none">{rupees(p.price)}</p>
        <p className="mt-20 max-w-440 text-[16px] leading-[1.55] text-paper/85">{p.blurb}</p>

        <fieldset ref={sizes} className="mt-30" aria-describedby={missing ? "size-error" : undefined}>
          <legend className={t.label}>{single ? "Size" : "Choose a size"}</legend>
          <div className="mt-12 flex flex-wrap gap-8">
            {p.sizes.map((s) => (
              <label key={s} className="relative cursor-pointer">
                <input type="radio" name="size" value={s} checked={size === s} onChange={() => { setSize(s); setMissing(false); }} className="peer absolute inset-0 size-full cursor-pointer opacity-0" />
                <span className={`grid h-48 min-w-56 place-items-center border px-14 text-[15px] transition peer-checked:border-bone peer-checked:bg-bone peer-checked:text-ink peer-hover:border-bone peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bone ${missing ? "border-[#e08b6d]" : "border-ash/60"} ${v === "v1" ? "" : "rounded-[8px]"}`}>{s}</span>
              </label>
            ))}
          </div>
          {missing && <p id="size-error" role="alert" className="mt-10 text-[14px] text-[#f0a58a]">Choose a size to add this to your bag.</p>}
        </fieldset>

        <button onClick={submit} className={`mt-24 h-54 w-full text-[15px] transition active:scale-[.99] sm:max-w-400 ${t.solid}`}>Add to bag</button>
        {added && <p className="mt-6 sm:max-w-400"><Link href={`/${v}/cart`} className="block py-10 text-center text-[14px] underline underline-offset-4">View bag</Link></p>}

        <h2 className={`mt-34 border-t border-line pt-20 ${t.label}`}>Details</h2>
        <ul className="mt-12 flex flex-col gap-6 text-[15px] leading-[1.5] text-paper/85">{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
      </div>
    </div>
  );
}
