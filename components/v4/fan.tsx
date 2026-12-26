"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FocusEvent, type PointerEvent } from "react";
import type { Post } from "@/lib/journal";
import { Book } from "./book";

export type FanPost = Pick<Post, "slug" | "title" | "topic" | "minutes" | "cover">;

const STEP = 2.9;       // degrees between neighbours on the arc
const SPACING = 0.8;    // distance between neighbours, in book widths
const RADIUS = SPACING / ((STEP * Math.PI) / 180);
const CRUISE = 0.5;     // books per second once it has settled
const BURST = 6;        // books per second as the row comes into focus
const tilt = [-2.5, 1.5, -1, 2, -2, 1, 2.5];
const lift = [0.05, 0, 0.03, -0.03, 0.04, 0.01, 0.05];
const mod = (a: number, n: number) => ((a % n) + n) % n;

/* Books riding an endless arc to the right. Pauses under the pointer, can be dragged, and follows keyboard focus. */
export function Fan({ posts, delay = 0 }: { posts: FanPost[]; delay?: number }) {
  const track = useRef<HTMLUListElement>(null);
  const [on, setOn] = useState(false);
  const [stopped, setStopped] = useState(false);
  const total = posts.length * 2;
  const m = useRef({ off: 0, v: 0, last: 0, raf: 0, w: 0, seen: false, live: false, stopped: false, hover: false, goal: null as number | null, drag: null as null | { x: number; off: number; t: number; px: number }, moved: false });

  const slot = useCallback((k: number) => mod(k - 3 + m.current.off + total / 2, total) - total / 2, [total]);

  const place = useCallback(() => {
    const s = m.current;
    [...(track.current?.children ?? [])].forEach((el, k) => {
      const at = slot(k);
      const a = (at * STEP * Math.PI) / 180;
      const i = k % posts.length;
      const x = Math.sin(a) * RADIUS * s.w;
      const y = ((1 - Math.cos(a)) * RADIUS + lift[i % lift.length]) * s.w;
      const st = (el as HTMLElement).style;
      st.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${(at * STEP + tilt[i % tilt.length]).toFixed(3)}deg)`;
      st.zIndex = String(Math.round(at) + total);
    });
  }, [posts.length, slot, total]);

  /* Runs only while something is moving and the row is on screen. */
  const kick = useCallback(() => {
    const s = m.current;
    if (s.raf) return;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - s.last) / 1000);
      s.last = now;
      const target = s.stopped || s.hover || s.goal !== null ? 0 : CRUISE;
      if (!s.drag) {
        s.v += (target - s.v) * (1 - Math.exp(-dt * (s.hover || s.goal !== null ? 7 : 1.7)));
        s.off += s.v * dt;
        if (s.goal !== null) s.off += (s.goal - s.off) * (1 - Math.exp(-dt * 8));
      }
      place();
      const busy = !!s.drag || target > 0 || Math.abs(s.v) > 0.004 || (s.goal !== null && Math.abs(s.goal - s.off) > 0.004);
      s.raf = busy && s.seen ? requestAnimationFrame(frame) : 0;
    };
    s.last = performance.now();
    s.raf = requestAnimationFrame(frame);
  }, [place]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const s = m.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) { s.stopped = true; setStopped(true); }
    const size = new ResizeObserver(() => { s.w = (el.firstElementChild as HTMLElement).offsetWidth; place(); });
    size.observe(el);
    let t: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(([e]) => {
      s.seen = e.isIntersecting;
      if (!s.seen) return;
      if (s.live) return kick();
      s.live = true;
      t = setTimeout(() => { setOn(true); if (!calm) s.v = BURST; kick(); }, calm ? 0 : delay * 1000);
    }, { threshold: 0.15 });
    io.observe(el);
    return () => { size.disconnect(); io.disconnect(); clearTimeout(t); cancelAnimationFrame(s.raf); s.raf = 0; s.live = false; };
  }, [delay, kick, place]);

  const down = (e: PointerEvent) => {
    if (e.button) return;
    const s = m.current;
    s.moved = false;
    s.drag = { x: e.clientX, off: s.off, t: e.timeStamp, px: e.clientX };
  };
  const move = (e: PointerEvent<HTMLElement>) => {
    const s = m.current;
    if (!s.drag) return;
    const dx = e.clientX - s.drag.x;
    if (!s.moved && Math.abs(dx) < 7) return;
    if (!s.moved) { s.moved = true; e.currentTarget.setPointerCapture(e.pointerId); kick(); }
    const unit = SPACING * s.w;
    const dt = Math.max(1, e.timeStamp - s.drag.t) / 1000;
    s.v = Math.max(-7, Math.min(7, 0.7 * s.v + 0.3 * ((e.clientX - s.drag.px) / unit / dt)));
    s.off = s.drag.off + dx / unit;
    s.drag.t = e.timeStamp;
    s.drag.px = e.clientX;
  };
  const up = () => { m.current.drag = null; kick(); };

  const focus = (e: FocusEvent, k: number) => {
    if (!e.target.matches(":focus-visible")) return;
    m.current.goal = m.current.off - slot(k);
    kick();
  };
  const toggle = () => { const n = !stopped; setStopped(n); m.current.stopped = n; if (n) m.current.v = 0; kick(); };

  return (
    <div
      data-on={on}
      className="fan relative touch-pan-y select-none [overflow:clip]"
      onPointerEnter={(e) => { if (e.pointerType === "mouse") m.current.hover = true; }}
      onPointerLeave={() => { m.current.hover = false; kick(); }}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      onClickCapture={(e) => { if (m.current.moved) { e.preventDefault(); e.stopPropagation(); m.current.moved = false; } }}
      onDragStart={(e) => e.preventDefault()}
    >
      <ul ref={track} aria-label="Journal posts" className="absolute left-1/2 top-[calc(var(--bw)*.12)] w-0">
        {[...posts, ...posts].map((p, k) => {
          const copy = k >= posts.length;
          return (
            <li key={k} aria-hidden={copy || undefined} className="absolute left-[calc(var(--bw)/-2)] top-0 w-[var(--bw)] origin-center will-change-transform">
              <Link href={`/v4/journal/${p.slug}`} tabIndex={copy ? -1 : undefined} draggable={false} onFocus={(e) => focus(e, k)} onBlur={() => { m.current.goal = null; kick(); }} aria-label={`${p.title}. ${p.topic}, ${p.minutes} minute read`} className="block transition-transform duration-300 ease-out hover:-translate-y-[5%] focus-visible:-translate-y-[5%]">
                <Book post={p} />
              </Link>
            </li>
          );
        })}
      </ul>
      <button onClick={toggle} onPointerDown={(e) => e.stopPropagation()} aria-label={stopped ? "Play the books" : "Pause the books"} className="absolute bottom-18 right-18 z-50 grid size-44 place-items-center rounded-full bg-ink text-paper transition hover:text-blue md:right-28">
        <svg viewBox="0 0 24 24" className="size-15" fill="currentColor" aria-hidden="true">{stopped ? <path d="M6 3v18l15-9z" /> : <path d="M5 3h5v18H5zM14 3h5v18h-5z" />}</svg>
      </button>
    </div>
  );
}
