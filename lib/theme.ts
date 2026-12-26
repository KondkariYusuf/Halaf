import type { V } from "./data";

export type NavItem = { label: string; href: string };

/* Look of the shop pages in each design. Layout and behaviour are shared. */
type Theme = {
  nav: NavItem[];
  gutter: string; font: string;
  band: string; bandPos: string;
  title: string; h2: string; label: string; small: string;
  solid: string; outline: string; chip: string; chipOn: string;
  card: string; media: string; stage: string; name: string; add: string;
};

const nav = (v: V, items: [string, string][]) => items.map(([label, to]) => ({ label, href: `/${v}${to}` }));

export const themes: Record<V, Theme> = {
  v1: {
    nav: nav("v1", [["New Arrivals", "/shop"], ["Denim", "/shop/denim"], ["T-Shirts", "/shop/t-shirts"], ["Hoodies", "/shop/hoodies"], ["Archive", "#archive"]]),
    gutter: "desk:px-[min(4.67vw,93px)]", font: "font-sans",
    band: "/images/a-room.webp", bandPos: "object-[0_42%]",
    title: "poster uppercase leading-[.84] text-[#d9cbbd] text-[clamp(84px,13vw,190px)]",
    h2: "poster uppercase leading-[.9] text-[#d9cbbd] text-[clamp(46px,5vw,72px)]",
    label: "font-mono uppercase tracking-[.04em] fs-12.5", small: "font-mono fs-12.5 text-ash",
    solid: "bg-bone text-ink uppercase font-medium hover:bg-white", outline: "border border-bone/70 uppercase hover:bg-bone hover:text-ink",
    chip: "font-mono uppercase tracking-[.04em] fs-13", chipOn: "border-bone text-paper",
    card: "", media: "aspect-square rounded-[8px] border border-line bg-[radial-gradient(circle_at_50%_60%,#3a332c,#15120f_75%)]",
    stage: "aspect-square rounded-[8px] border border-line bg-[radial-gradient(circle_at_50%_60%,#3a332c,#15120f_75%)]",
    name: "uppercase fs-14", add: "size-44 border border-bone/70 hover:bg-bone hover:text-ink desk:size-34",
  },
  v2: {
    nav: nav("v2", [["New Arrivals", "/shop"], ["Collections +", "/shop"], ["Denim", "/shop/denim"], ["Tops", "/shop/tops"], ["Essentials", "/shop/essentials"]]),
    gutter: "desk:px-[min(4.5vw,90px)]", font: "font-sans",
    band: "/images/b-mount.webp", bandPos: "object-bottom",
    title: "font-archivo font-black uppercase leading-[.82] stretch-110 tracking-[-.07em] text-paper text-[clamp(56px,8.6vw,132px)]",
    h2: "font-archivo font-extrabold uppercase leading-[.92] stretch-68 tracking-[-.02em] [word-spacing:.1em] text-[clamp(38px,3.6vw,56px)]",
    label: "uppercase tracking-[.05em] fs-13", small: "font-mono fs-12.5 text-ash",
    solid: "bg-bone text-ink uppercase font-medium hover:bg-white", outline: "border border-white/25 uppercase hover:bg-bone hover:text-ink",
    chip: "uppercase tracking-[.05em] fs-13.5", chipOn: "border-bone text-paper",
    card: "rounded-[14px] border border-white/15 bg-white/[.05] p-10 sm:p-14", media: "aspect-square rounded-[8px]",
    stage: "aspect-square rounded-[14px] border border-white/15 bg-white/[.05]",
    name: "font-mono uppercase fs-13.5", add: "size-44 bg-white text-ink hover:bg-bone",
  },
  v3: {
    nav: nav("v3", [["New Arrivals", "/shop"], ["Denim", "/shop/denim"], ["T-Shirts", "/shop/t-shirts"], ["Hoodies", "/shop/hoodies"], ["Essentials", "/shop/essentials"], ["About", "#fabric"]]),
    gutter: "desk:px-[min(5.14vw,103px)]", font: "font-round",
    band: "/images/c-denim.webp", bandPos: "object-[50%_38%] !opacity-100",
    title: "font-archivo font-extrabold uppercase leading-[.86] stretch-62 tracking-[-.035em] [word-spacing:.12em] text-bone text-[clamp(68px,9vw,136px)]",
    h2: "font-archivo font-extrabold uppercase leading-[.92] stretch-62 tracking-[-.03em] [word-spacing:.12em] text-bone text-[clamp(40px,3.8vw,58px)]",
    label: "fs-15", small: "fs-14 text-ash",
    solid: "bg-bone text-ink font-medium hover:bg-white", outline: "border border-bone/60 hover:bg-bone hover:text-ink",
    chip: "fs-15.5", chipOn: "border-bone text-paper",
    card: "", media: "aspect-[5/7] rounded-[12px] bg-[linear-gradient(180deg,#8d857c,#a79f96)]",
    stage: "aspect-[4/5] rounded-[12px] bg-[linear-gradient(180deg,#8d857c,#a79f96)]",
    name: "fs-16", add: "size-44 border border-bone/70 hover:bg-bone hover:text-ink desk:size-34",
  },
};
