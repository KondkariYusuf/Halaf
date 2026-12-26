"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Left, Right } from "./icons";

/* Swipeable row with previous and next buttons that switch off at each end. */
export function Carousel({ label, track, arrow, prev, next, children }: { label: string; track: string; arrow: string; prev: string; next: string; children: React.ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState({ start: true, end: false });

  const sync = useCallback(() => {
    const el = ref.current;
    if (el) setAt({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    sync();
    const ro = new ResizeObserver(sync);
    if (ref.current) ro.observe(ref.current);
    return () => ro.disconnect();
  }, [sync]);

  const go = (dir: number) => {
    const el = ref.current;
    const [a, b] = el ? [el.children[0], el.children[1]] : [];
    if (el && a && b) el.scrollBy({ left: dir * (b.getBoundingClientRect().left - a.getBoundingClientRect().left), behavior: "smooth" });
  };

  const cls = `grid place-items-center rounded-full border border-bone/70 text-bone transition hover:bg-bone hover:text-ink disabled:pointer-events-none disabled:opacity-40 ${arrow}`;
  return (
    <>
      <ul ref={ref} onScroll={sync} tabIndex={0} aria-label={label} className={`no-bar flex snap-x snap-mandatory overflow-x-auto ${track}`}>{children}</ul>
      <button aria-label="Previous products" disabled={at.start} onClick={() => go(-1)} className={`${cls} ${prev}`}><Left className="size-1/2" /></button>
      <button aria-label="Next products" disabled={at.end} onClick={() => go(1)} className={`${cls} ${next}`}><Right className="size-1/2" /></button>
    </>
  );
}
