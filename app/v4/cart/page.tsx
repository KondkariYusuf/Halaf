import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";
import { Nav } from "@/components/v4/nav";

export const metadata: Metadata = { title: "Your bag | HALAF" };

export default function Cart() {
  return (
    <>
      <Nav />
      <div className="px-20 pt-90 md:px-28 md:pt-120">
        <h1 className="text-[clamp(52px,7.4vw,116px)] font-bold leading-[.92] tracking-[-.06em]">Your bag</h1>
        <CartView />
      </div>
    </>
  );
}
