"use client";
import { useState } from "react";
import type { Product, V } from "@/lib/data";
import { themes } from "@/lib/theme";
import { ProductCard } from "./product-card";

const sorts = {
  featured: { label: "Featured", by: () => 0 },
  low: { label: "Price, low to high", by: (a: Product, b: Product) => a.price - b.price },
  high: { label: "Price, high to low", by: (a: Product, b: Product) => b.price - a.price },
};

export function ShopGrid({ v, items }: { v: V; items: Product[] }) {
  const [sort, setSort] = useState<keyof typeof sorts>("featured");
  const t = themes[v];
  return (
    <div className={`px-20 ${t.gutter}`}>
      <div className={`flex items-center justify-between py-18 ${t.small}`}>
        <p>{items.length} {items.length === 1 ? "style" : "styles"}</p>
        <label className="flex items-center gap-8">Sort
          <select value={sort} onChange={(e) => setSort(e.target.value as keyof typeof sorts)} className="h-44 cursor-pointer bg-ink pr-4 text-paper">
            {Object.entries(sorts).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}
          </select>
        </label>
      </div>
      <ul className="grid grid-cols-2 gap-x-12 gap-y-30 md:grid-cols-3 md:gap-x-20 md:gap-y-40 desk:grid-cols-4">
        {items.toSorted(sorts[sort].by).map((p, i) => <li key={p.id}><ProductCard v={v} p={p} index={i} /></li>)}
      </ul>
    </div>
  );
}
