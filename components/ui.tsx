import Link from "next/link";
import type { V } from "@/lib/data";
import { themes } from "@/lib/theme";
import { HeaderIcons } from "./store";

export const Logo = ({ v, className = "" }: { v: V; className?: string }) => (
  <Link href={`/${v}`} aria-label="HALAF home" className={`flex items-start font-logo font-medium leading-none tracking-[.6em] text-bone ${className}`}>
    HALAF<sup className="relative -left-[.5em] top-[.3em] text-[.4em] leading-none tracking-normal" aria-hidden="true">®</sup>
  </Link>
);

const look = {
  v1: { bar: "inset-x-0 px-20 desk:h-46 desk:pl-56 desk:pr-40", logo: "desk:fs-22.5", nav: "left-366 gap-57 fs-10.5 font-medium uppercase", gap: "desk:gap-25", icon: "size-21 desk:size-17.5" },
  v2: { bar: "inset-x-20 border-b border-ash/40 desk:left-69 desk:right-52 desk:h-62", logo: "desk:fs-27", nav: "left-419 gap-53 fs-14 uppercase", gap: "desk:gap-31", icon: "size-21 desk:size-23" },
  v3: { bar: "inset-x-0 px-20 desk:h-72 desk:pl-79 desk:pr-70", logo: "desk:fs-25", nav: "left-465 gap-53 fs-14.5", gap: "desk:gap-25", icon: "size-21 desk:size-23" },
};

export function SiteHeader({ v }: { v: V }) {
  const l = look[v];
  return (
    <header className={`absolute top-0 z-20 flex h-60 items-center justify-between ${l.bar}`}>
      <Logo v={v} className={`fs-22 ${l.logo}`} />
      <nav aria-label="Main" className={`absolute hidden desk:flex ${l.nav}`}>
        {themes[v].nav.map((n) => <Link key={n.label} href={n.href} className="transition hover:text-bone/60">{n.label}</Link>)}
      </nav>
      <HeaderIcons className={`gap-6 ${l.gap}`} icon={l.icon} menuOnDesktop={v === "v1"} />
    </header>
  );
}
