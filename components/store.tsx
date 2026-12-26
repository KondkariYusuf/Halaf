"use client";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { catalog, defaultSize, rupees, type Product, type V } from "@/lib/data";
import { themes } from "@/lib/theme";
import { Bag, Close, Menu, Plus, Search, User } from "./icons";

type Panel = "menu" | "bag" | "search" | "account" | null;
type Saved = { id: string; size: string; qty: number };
export type Line = Saved & { product: Product };
type Store = {
  v: V; ready: boolean; lines: Line[]; count: number; total: number;
  add: (p: Product, size?: string, qty?: number) => void;
  setQty: (l: Saved, qty: number) => void;
  setSize: (l: Saved, size: string) => void;
  open: (p: Panel) => void;
};

export const MAX_QTY = 10;
const KEY = "halaf-bag";
const same = (a: Saved, b: Saved) => a.id === b.id && a.size === b.size;
const put = (ls: Saved[], n: Saved) =>
  ls.some((l) => same(l, n)) ? ls.map((l) => (same(l, n) ? { ...l, qty: Math.min(MAX_QTY, l.qty + n.qty) } : l)) : [...ls, n];

function load(): Saved[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (!Array.isArray(raw)) return [];
    return raw.filter((l) => catalog.v1.some((p) => p.id === l?.id && p.sizes.includes(l.size)) && Number.isInteger(l.qty) && l.qty > 0 && l.qty <= MAX_QTY);
  } catch { return []; }
}

const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore must be used inside StoreProvider");
  return s;
};

const TITLES = { menu: "Menu", bag: "Your bag", search: "Search", account: "Account" };

function Row({ p, note, href, onGo, children }: { p: Product; note: string; href: string; onGo: () => void; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-14 border-b border-line py-12">
      <Link href={href} onClick={onGo} className="flex min-w-0 flex-1 items-center gap-14">
        <span className="relative size-64 shrink-0 overflow-hidden rounded-[6px] bg-coal"><Image src={p.img} alt="" fill sizes="64px" className={p.cutout ? "object-contain p-6" : "object-cover"} /></span>
        <span className="min-w-0 text-[14px]">{p.name}<br /><span className="text-ash">{note}</span></span>
      </Link>
      {children}
    </li>
  );
}

export function StoreProvider({ v, children }: { v: V; children: React.ReactNode }) {
  const [saved, setSaved] = useState<Saved[]>([]);
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [said, setSaid] = useState({ text: "", n: 0 });
  const [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const path = usePathname();

  /* The bag lives in this browser and is shared by every design and open tabs. */
  useEffect(() => {
    const sync = () => setSaved(load());
    sync();
    setReady(true);
    const onStorage = (e: StorageEvent) => { if (e.key === KEY) sync(); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* storage blocked: the bag lasts until reload */ }
  }, [saved, ready]);

  const store = useMemo<Store>(() => {
    const lines = saved.flatMap((l) => { const product = catalog[v].find((p) => p.id === l.id); return product ? [{ ...l, product }] : []; });
    return {
      v, ready, lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
      add: (p, size = defaultSize(p), qty = 1) => {
        setSaved((ls) => put(ls, { id: p.id, size, qty }));
        setSaid((s) => ({ text: `${p.name}${p.sizes.length > 1 ? `, size ${size},` : ""} added to bag`, n: s.n + 1 }));
      },
      setQty: (l, qty) => setSaved((ls) => qty < 1 ? ls.filter((x) => !same(x, l)) : ls.map((x) => (same(x, l) ? { ...x, qty: Math.min(MAX_QTY, qty) } : x))),
      setSize: (l, size) => setSaved((ls) => {
        const next = { id: l.id, size, qty: l.qty };
        return ls.some((x) => same(x, next)) ? put(ls.filter((x) => !same(x, l)), next) : ls.map((x) => (same(x, l) ? next : x));
      }),
      open: setPanel,
    };
  }, [saved, ready, v]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (panel && !d.open) d.showModal();
    if (!panel && d.open) d.close();
    document.documentElement.style.overflow = panel ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [panel]);
  useEffect(() => setPanel(null), [path]);
  useEffect(() => {
    if (!said.text) return;
    const t = setTimeout(() => setSaid((s) => ({ ...s, text: "" })), 2200);
    return () => clearTimeout(t);
  }, [said.n, said.text]);

  const close = () => setPanel(null);
  const found = catalog[v].filter((p) => p.long.concat(" ", p.name, " ", p.cat).toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <Ctx.Provider value={store}>
      {children}
      <div role="status" className={`fixed bottom-20 left-1/2 z-50 max-w-[calc(100vw-32px)] -translate-x-1/2 bg-bone px-18 py-11 text-center text-[13px] font-medium text-ink transition duration-300 ${said.text && !panel ? "opacity-100" : "pointer-events-none translate-y-8 opacity-0"}`}>{said.text}</div>

      <dialog
        ref={dialog}
        aria-label={panel ? TITLES[panel] : undefined}
        onClose={close}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full max-w-[420px] border-l border-line bg-ink text-paper backdrop:bg-black/70"
      >
        {panel && (
          <div className="flex h-full flex-col p-24">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-[13px] uppercase tracking-[.12em]">{TITLES[panel]}</h2>
              <button onClick={close} aria-label="Close" className="-m-12 p-12"><Close className="size-20" /></button>
            </div>

            {panel === "menu" && (
              <nav aria-label="Menu" className="mt-28 flex flex-col overflow-y-auto">
                {themes[v].nav.map((n) => (
                  <Link key={n.label} href={n.href} onClick={close} aria-current={path === n.href ? "page" : undefined} className={`border-b border-line py-14 leading-[1.05] text-bone transition hover:pl-8 aria-[current=page]:underline aria-[current=page]:decoration-1 aria-[current=page]:underline-offset-[.16em] ${themes[v].menu}`}>{n.label}</Link>
                ))}
                <button onClick={() => setPanel("account")} className="mt-18 self-start py-8 text-[14px]">Account</button>
                <Link href="/" className="py-8 text-[13px] text-ash underline underline-offset-4">All homepages</Link>
              </nav>
            )}

            {panel === "bag" && (store.lines.length === 0 ? (
              <p className="mt-28 text-[14px] text-ash">Your bag is empty. <Link href={`/${v}/shop`} onClick={close} className="text-paper underline underline-offset-4">Shop all</Link></p>
            ) : (
              <>
                <ul className="mt-16 flex-1 overflow-y-auto">
                  {store.lines.map((l) => (
                    <Row key={l.id + l.size} p={l.product} href={`/${v}/product/${l.id}`} onGo={close} note={`${l.size} · ${l.qty} × ${rupees(l.product.price)}`}>
                      <button onClick={() => store.setQty(l, 0)} aria-label={`Remove ${l.product.name}, ${l.size}`} className="p-12 text-ash hover:text-paper"><Close className="size-14" /></button>
                    </Row>
                  ))}
                </ul>
                <p className="flex justify-between py-18 text-[15px]"><span>Subtotal</span><span>{rupees(store.total)}</span></p>
                <Link href={`/${v}/cart`} onClick={close} className="grid h-48 place-items-center bg-bone text-[14px] font-medium text-ink transition hover:opacity-85">View bag</Link>
              </>
            ))}

            {panel === "search" && (
              <>
                <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" aria-label="Search products" className="mt-24 w-full border-b border-line bg-transparent py-10 text-[18px] outline-none placeholder:text-ash focus:border-bone" />
                <ul className="mt-8 flex-1 overflow-y-auto">
                  {found.map((p) => (
                    <Row key={p.id} p={p} href={`/${v}/product/${p.id}`} onGo={close} note={rupees(p.price)}>
                      <button onClick={() => store.add(p)} aria-label={`Add ${p.name} to bag`} className="grid size-40 place-items-center rounded-full border border-ash"><Plus className="size-14" /></button>
                    </Row>
                  ))}
                </ul>
                {found.length === 0 && <p className="text-[14px] text-ash">No products match “{query}”.</p>}
              </>
            )}

            {panel === "account" && <p className="mt-28 text-[14px] text-ash">Sign in is not connected yet.</p>}
          </div>
        )}
      </dialog>
    </Ctx.Provider>
  );
}

/* Search, account, bag and menu buttons. `menuOnDesktop` keeps the menu icon at every width. */
export function HeaderIcons({ className = "", icon = "size-17", menuOnDesktop = false }: { className?: string; icon?: string; menuOnDesktop?: boolean }) {
  const { count, open } = useStore();
  const hit = "relative grid min-h-44 min-w-32 place-items-center transition hover:text-white desk:min-h-0 desk:min-w-0";
  return (
    <div className={`flex items-center text-bone ${className}`}>
      <button className={hit} aria-label="Search" onClick={() => open("search")}><Search className={icon} /></button>
      <button className={`${hit} max-[419px]:hidden`} aria-label="Account" onClick={() => open("account")}><User className={icon} /></button>
      <button className={hit} aria-label={`Bag, ${count} items`} onClick={() => open("bag")}>
        <span className="relative">
          <Bag className={icon} />
          <b className="absolute -right-7 -top-4 grid h-12 min-w-12 place-items-center rounded-full bg-bone px-2 font-sans fs-8 font-bold leading-none text-ink">{count}</b>
        </span>
      </button>
      <button className={`${hit} ${menuOnDesktop ? "" : "desk:hidden"}`} aria-label="Menu" onClick={() => open("menu")}><Menu className={icon} /></button>
    </div>
  );
}

export function AddButton({ product, className = "" }: { product: Product; className?: string }) {
  const { add } = useStore();
  return (
    <button onClick={() => add(product)} aria-label={`Add ${product.name} to bag`} className={`grid shrink-0 place-items-center rounded-full transition active:scale-90 ${className}`}>
      <Plus className="size-1/2" />
    </button>
  );
}
