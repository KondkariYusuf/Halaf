import type { V } from "./data";

export type NavItem = { label: string; href: string };

/* Look of the shop pages in each design. Layout and behaviour are shared. */
type Theme = {
  nav: NavItem[]; menu: string;
  gutter: string; font: string;
  band: string; bandPos: string;
  title: string; h2: string; label: string; small: string;
  solid: string; outline: string; chip: string; chipOn: string;
  media: string; stage: string; name: string; add: string;
};

const nav = (v: V, items: [string, string][]) => items.map(([label, to]) => ({ label, href: `/${v}${to}` }));

export const themes: Record<V, Theme> = {
  v1: {
    nav: nav("v1", [["New Arrivals", "/shop"], ["Denim", "/shop/denim"], ["T-Shirts", "/shop/t-shirts"], ["Hoodies", "/shop/hoodies"], ["Archive", "#archive"]]),
    menu: "font-gothic text-[34px] uppercase",
    gutter: "desk:px-[min(4.67vw,93px)]", font: "font-sans",
    band: "/images/a-room.webp", bandPos: "object-[0_42%]",
    title: "poster uppercase leading-[.84] text-[#d9cbbd] text-[clamp(84px,13vw,190px)]",
    h2: "poster uppercase leading-[.9] text-[#d9cbbd] text-[clamp(46px,5vw,72px)]",
    label: "font-mono uppercase tracking-[.04em] fs-12.5", small: "font-mono fs-12.5 text-ash",
    solid: "bg-bone text-ink uppercase font-medium hover:bg-white", outline: "border border-bone/70 uppercase hover:bg-bone hover:text-ink",
    chip: "font-mono uppercase tracking-[.04em] fs-13", chipOn: "border-bone text-paper",
    media: "aspect-square rounded-[8px] border border-line bg-[radial-gradient(circle_at_50%_60%,#3a332c,#15120f_75%)]",
    stage: "aspect-square rounded-[8px] border border-line bg-[radial-gradient(circle_at_50%_60%,#3a332c,#15120f_75%)]",
    name: "uppercase fs-14", add: "size-44 border border-bone/70 hover:bg-bone hover:text-ink desk:size-34",
  },
  v3: {
    nav: nav("v3", [["New Arrivals", "/shop"], ["Denim", "/shop/denim"], ["T-Shirts", "/shop/t-shirts"], ["Hoodies", "/shop/hoodies"], ["Essentials", "/shop/essentials"], ["About", "#fabric"]]),
    menu: "font-gothic text-[34px] uppercase",
    gutter: "desk:px-[min(5.14vw,103px)]", font: "font-round",
    band: "/images/c-denim.webp", bandPos: "object-[50%_38%] !opacity-100",
    title: "font-archivo font-extrabold uppercase leading-[.86] stretch-62 tracking-[-.035em] [word-spacing:.12em] text-bone text-[clamp(68px,9vw,136px)]",
    h2: "font-archivo font-extrabold uppercase leading-[.92] stretch-62 tracking-[-.03em] [word-spacing:.12em] text-bone text-[clamp(40px,3.8vw,58px)]",
    label: "fs-15", small: "fs-14 text-ash",
    solid: "bg-bone text-ink font-medium hover:bg-white", outline: "border border-bone/60 hover:bg-bone hover:text-ink",
    chip: "fs-15.5", chipOn: "border-bone text-paper",
    media: "aspect-[5/7] rounded-[12px] bg-[linear-gradient(180deg,#8d857c,#a79f96)]",
    stage: "aspect-[4/5] rounded-[12px] bg-[linear-gradient(180deg,#8d857c,#a79f96)]",
    name: "fs-16", add: "size-44 border border-bone/70 hover:bg-bone hover:text-ink desk:size-34",
  },
  v4: {
    nav: nav("v4", [["Shop all", "/shop"], ["Denim", "/shop/denim"], ["Jackets", "/shop/jackets"], ["Tops", "/shop/tops"], ["Accessories", "/shop/accessories"], ["About and journal", "/journal"]]),
    menu: "font-tight text-[34px] font-semibold tracking-[-.045em]",
    gutter: "md:px-28", font: "font-tight",
    band: "", bandPos: "",
    title: "", h2: "font-tight font-bold leading-[.95] tracking-[-.055em] text-[clamp(38px,4.4vw,68px)]",
    label: "text-[15px] font-medium", small: "text-[14px] text-ash",
    solid: "rounded-full bg-bone text-ink font-medium hover:bg-blue", outline: "rounded-full border border-bone hover:bg-bone hover:text-ink",
    chip: "", chipOn: "",
    media: "aspect-[4/5] bg-[#dddad4]", stage: "aspect-[4/5] bg-[#dddad4]",
    name: "text-[16px] font-medium", add: "",
  },
};
