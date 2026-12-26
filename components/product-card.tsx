import Image from "next/image";
import Link from "next/link";
import { rupees, type Product, type V } from "@/lib/data";
import { themes } from "@/lib/theme";
import { Bag } from "./icons";
import { AddButton } from "./store";

export function ProductCard({ v, p, index }: { v: V; p: Product; index?: number }) {
  const t = themes[v];
  return (
    <article className={`flex h-full flex-col ${t.card}`}>
      <Link href={`/${v}/product/${p.id}`} className="group block flex-1">
        <span className={`relative block overflow-hidden ${t.media}`}>
          <Image src={p.img} alt="" fill sizes="(min-width:1100px) 24vw, (min-width:768px) 33vw, 50vw" className={`transition duration-500 group-hover:scale-[1.04] ${p.cutout ? "object-contain p-[11%]" : "object-cover"}`} />
          {v === "v1" && index !== undefined && <span className="absolute left-12 top-12 font-mono fs-12.5 leading-none">{String(index + 1).padStart(2, "0")} /</span>}
        </span>
        <span className={`mt-12 block leading-[1.35] ${t.name}`}>{p.name}</span>
      </Link>
      <div className="flex items-center justify-between">
        <p className="fs-15 font-medium">{rupees(p.price)}</p>
        <AddButton product={p} className={t.add}>{v === "v2" ? <Bag className="size-18" /> : undefined}</AddButton>
      </div>
    </article>
  );
}
