"use client";
import { useState } from "react";
import type { Product } from "@/lib/data";
import { Motion } from "./motion";
import { wait } from "./wait";
import { Tile } from "./tile";

const sorts = {
  featured: { label: "Featured", by: () => 0 },
  low: { label: "Price, low to high", by: (a: Product, b: Product) => a.price - b.price },
  high: { label: "Price, high to low", by: (a: Product, b: Product) => b.price - a.price },
};

/* Four across. In a full collection every ninth slot (the 7th tile) takes a double block. */
export function Grid({ items }: { items: Product[] }) {
  const [sort, setSort] = useState<keyof typeof sorts>("featured");
  return (
    <>
      <div className="flex items-center justify-between py-14 text-[14px] text-ash">
        <p>{items.length} {items.length === 1 ? "style" : "styles"}</p>
        <label className="flex items-center gap-8">Sort
          <select value={sort} onChange={(e) => setSort(e.target.value as keyof typeof sorts)} className="h-44 cursor-pointer bg-ink pr-4 text-paper">
            {Object.entries(sorts).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}
          </select>
        </label>
      </div>
      <ul className="grid grid-flow-dense grid-cols-2 gap-x-12 gap-y-34 md:grid-cols-4 md:gap-x-16 md:gap-y-48">
        {items.toSorted(sorts[sort].by).map((p, i) => {
          const wide = items.length >= 9 && i % 9 === 6;
          return <Motion as="li" key={p.id} at={0.1} style={wait((i % 4) * 0.11)} className={wide ? "mo max-md:col-span-2 md:col-span-2 md:col-start-3 md:row-span-2" : "mo"}><Tile p={p} wide={wide} /></Motion>;
        })}
      </ul>
    </>
  );
}
