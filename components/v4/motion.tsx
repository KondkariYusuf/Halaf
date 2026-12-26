"use client";
import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

/*
  Plays the entrance of every `.mo` inside it (or of itself) once, when it scrolls into view.
  Styles are in globals.css. Give an element `--d` to delay it. After the entrance the state
  becomes "done", so moving the element later (sorting, for example) does not replay it.
*/
export function Motion({ as: Tag = "div", className, at = 0.2, children, ...rest }: { as?: ElementType; className?: string; at?: number; children: ReactNode; [k: string]: unknown }) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState("0");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let t: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setState("1");
      t = setTimeout(() => setState("done"), 3500);
    }, { threshold: at });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(t); };
  }, [at]);

  return <Tag ref={ref} data-mo={state} className={className} {...rest}>{children}</Tag>;
}
