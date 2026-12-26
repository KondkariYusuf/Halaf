"use client";
import { useEffect, useState } from "react";
import { useStore } from "@/components/store";
import { Logo } from "@/components/ui";

/* Menu left, logo centre, cart and sign in right. Clear over the home hero, solid everywhere else. */
export function Nav({ overHero = false }: { overHero?: boolean }) {
  const { open, count } = useStore();
  const [clear, setClear] = useState(overHero);

  useEffect(() => {
    if (!overHero) return;
    const hero = document.getElementById("hero");
    const check = () => setClear(!!hero && hero.getBoundingClientRect().bottom > 64);
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => { window.removeEventListener("scroll", check); window.removeEventListener("resize", check); };
  }, [overHero]);

  const link = "py-12 text-[14px] leading-none underline underline-offset-4 transition hover:text-blue";
  return (
    <header className={`fixed inset-x-0 top-0 z-40 grid h-60 grid-cols-[1fr_auto_1fr] items-center px-20 transition-colors duration-300 md:px-28 ${clear ? "" : "bg-ink"} ${overHero ? "nav-in" : ""}`}>
      <button onClick={() => open("menu")} className={`justify-self-start ${link}`}>Menu</button>
      <Logo v="v4" className="translate-x-[.3em] !font-bold text-[17px] !tracking-[.32em] md:text-[19px]" />
      <div className="flex gap-20 justify-self-end md:gap-26">
        <button onClick={() => open("bag")} className={link}>Cart ({count})</button>
        <button onClick={() => open("account")} className={`max-[419px]:hidden ${link}`}>Sign in</button>
      </div>
    </header>
  );
}
