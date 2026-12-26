"use client";
import Image from "next/image";
import Link from "next/link";
import { rupees } from "@/lib/data";
import { themes } from "@/lib/theme";
import { Close, Plus } from "./icons";
import { MAX_QTY, useStore } from "./store";

export function CartView() {
  const { v, ready, lines, count, total, setQty, setSize } = useStore();
  const t = themes[v];
  if (!ready) return <p className="mt-30 min-h-300 text-[15px] text-ash">Loading your bag…</p>;
  if (lines.length === 0) return (
    <div className="mt-24 min-h-300">
      <p className="text-[16px] text-paper/85">Nothing in here yet.</p>
      <Link href={`/${v}/shop`} className={`mt-24 inline-grid h-50 place-items-center px-32 text-[15px] transition ${t.solid}`}>Shop all</Link>
    </div>
  );

  const step = "grid size-44 place-items-center transition hover:text-white disabled:opacity-35";
  return (
    <div className="mt-24 grid gap-40 desk:mt-34 desk:grid-cols-[minmax(0,1fr)_340px] desk:gap-[6vw]">
      <ul className="border-t border-line">
        {lines.map((l) => {
          const label = `${l.product.name}, ${l.size}`;
          return (
            <li key={l.id + l.size} className="flex gap-16 border-b border-line py-20 sm:gap-24">
              <Link href={`/${v}/product/${l.id}`} className={`relative block w-92 shrink-0 self-start overflow-hidden sm:w-124 ${t.media}`}>
                <Image src={l.product.img} alt={l.product.name} fill sizes="124px" className={l.product.cutout ? "object-contain p-10" : "object-cover"} />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-12">
                <div className="flex items-start justify-between gap-12">
                  <div>
                    <Link href={`/${v}/product/${l.id}`} className={`block leading-[1.35] hover:underline ${t.name}`}>{l.product.long}</Link>
                    {l.product.sizes.length > 1 ? (
                      <label className="mt-2 flex items-center gap-6 text-[14px] text-ash">Size
                        <select value={l.size} onChange={(e) => setSize(l, e.target.value)} aria-label={`Size for ${l.product.name}`} className="h-40 cursor-pointer bg-ink text-paper">
                          {l.product.sizes.map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </label>
                    ) : <p className="mt-8 text-[14px] text-ash">{l.size}</p>}
                  </div>
                  <button onClick={() => setQty(l, 0)} aria-label={`Remove ${label}`} className="-mr-14 -mt-12 p-14 text-ash hover:text-paper"><Close className="size-15" /></button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center border border-line" role="group" aria-label={`Quantity of ${label}`}>
                    <button onClick={() => setQty(l, l.qty - 1)} disabled={l.qty === 1} aria-label="One less" className={step}><i className="h-px w-12 bg-current" /></button>
                    <span className="min-w-24 text-center text-[15px]" aria-live="polite">{l.qty}</span>
                    <button onClick={() => setQty(l, l.qty + 1)} disabled={l.qty >= MAX_QTY} aria-label="One more" className={step}><Plus className="size-14" /></button>
                  </div>
                  <p className="text-[16px] font-medium">{rupees(l.qty * l.product.price)}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <section aria-labelledby="sum" className="self-start desk:sticky desk:top-30">
        <h2 id="sum" className={t.label}>Summary</h2>
        <p className="mt-16 flex justify-between border-b border-line pb-16 text-[15px] text-paper/85"><span>Items</span><span>{count}</span></p>
        <p className="flex justify-between py-18 text-[19px] font-medium"><span>Subtotal</span><span>{rupees(total)}</span></p>
        <button disabled className={`h-54 w-full text-[15px] opacity-45 ${t.solid} pointer-events-none`}>Checkout</button>
        <p className="mt-10 text-[13px] text-ash">Checkout is not connected yet.</p>
        <Link href={`/${v}/shop`} className={`mt-18 grid h-50 place-items-center text-[14px] transition ${t.outline}`}>Continue shopping</Link>
      </section>
    </div>
  );
}
