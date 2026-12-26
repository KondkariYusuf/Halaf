import Image from "next/image";
import Link from "next/link";
import { UpRight } from "@/components/icons";

const options = [
  { href: "/v1", name: "Denim Archive", note: "Gallery set, floating jacket", img: "/images/a-hero.webp" },
  { href: "/v2", name: "The Denim Archive", note: "Portrait hero, product card", img: "/images/b-hero.webp" },
  { href: "/v3", name: "Denim Reimagined", note: "Open sky, clean product row", img: "/images/c-hero.webp" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[1320px] flex-col justify-center gap-32 px-20 py-48">
      <h1 className="font-gothic text-[clamp(52px,8vw,96px)] uppercase leading-[.86] text-bone">Halaf homepages</h1>
      <ul className="grid gap-20 md:grid-cols-3">
        {options.map((o) => (
          <li key={o.href}>
            <Link href={o.href} className="group block">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-[8px]"><Image src={o.img} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" /></span>
              <span className="mt-14 flex items-center justify-between text-[18px] font-medium">{o.name}<UpRight className="size-14" /></span>
              <span className="text-[14px] text-ash">{o.note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
