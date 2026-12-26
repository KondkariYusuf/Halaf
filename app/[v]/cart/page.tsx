import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";
import { ShopShell } from "@/components/shop-shell";
import type { V } from "@/lib/data";
import { themes } from "@/lib/theme";

export const metadata: Metadata = { title: "Your bag | HALAF" };

export default async function Cart({ params }: { params: Promise<{ v: string }> }) {
  const v = (await params).v as "v1" | "v3";
  return (
    <ShopShell v={v}>
      <div className={`px-20 pt-96 desk:pt-[max(112px,9vw)] ${themes[v].gutter}`}>
        <h1 className={themes[v].h2.replace(/text-\[clamp[^\]]+\]/, "text-[clamp(60px,7vw,108px)]")}>Your bag</h1>
        <CartView />
      </div>
    </ShopShell>
  );
}
