import type { Metadata } from "next";
import { Lineup } from "@/components/v4/lineup";
import { Nav } from "@/components/v4/nav";

export const metadata: Metadata = { title: "Lookbook | HALAF", description: "Five people, five ways to wear loose denim." };

export default function Lookbook() {
  return (
    <div className="-mb-100 md:-mb-140">
      <Nav />
      <Lineup />
    </div>
  );
}
