/* v1 and v3 share the dark pages in app/[v]. v4 is the light design in app/v4. */
export const versions = ["v1", "v3"] as const;
export type V = (typeof versions)[number] | "v4";

export type Product = {
  id: string; name: string; long: string; price: number; cat: string;
  img: string; cutout: boolean; gallery: string[]; sizes: string[]; blurb: string; details: string[];
};

const waist = ["28", "30", "32", "34", "36"];
const tops = ["S", "M", "L", "XL"];
const I = (n: string) => `/images/${n}.webp`;

type Seed = Omit<Product, "img" | "cutout" | "gallery" | "long"> & { long?: string; photo?: string; cut?: string; more: string[] };

/*
  The catalog. Names and prices of the first three and the vintage jacket come from the
  references; everything else (names, prices, copy, sizes) is sample content to replace.
  `photo: "p1"` means the shot exists in both studios: a-p1 (dark) and c-p1 (light).
*/
const seeds: Seed[] = [
  { id: "baggy-denim", name: "Baggy Denim", price: 2499, cat: "denim", photo: "p1", more: ["c-denim"], sizes: waist, blurb: "A loose leg with room through the thigh and a soft stack at the shoe.", details: ["Baggy fit, mid rise", "Light wash with natural fading", "Five pockets, button fly"] },
  { id: "cargo-denim", name: "Cargo Denim", price: 2799, cat: "denim", photo: "p2", more: ["a-strip"], sizes: waist, blurb: "Washed black denim with deep thigh pockets and a wide, heavy drape.", details: ["Baggy fit, mid rise", "Washed black", "Flap cargo pockets on both legs"] },
  { id: "wide-fit-denim", name: "Wide Fit Denim", price: 2599, cat: "denim", photo: "p3", more: ["a-button"], sizes: waist, blurb: "A clean, straight line from hip to hem. The quiet one of the series.", details: ["Wide straight fit, high rise", "Light blue wash", "No side pockets, plain leg"] },
  { id: "washed-loose-jean", name: "Washed Loose Jean", price: 2399, cat: "denim", cut: "cut-jeans", more: ["b-cat1"], sizes: waist, blurb: "Curved through the leg and gathered at the hem, with a worn-in front.", details: ["Loose curved fit", "Blue wash, faded front", "Five pockets"] },
  { id: "vintage-jacket", name: "Vintage Wash Denim Jacket", price: 3499, cat: "jackets", cut: "b-jacket", more: ["b-back", "b-label"], sizes: tops, blurb: "Boxy, cropped and washed until it looks found. Cross stitch on the back.", details: ["Boxy cropped fit", "Charcoal wash", "Two chest pockets, metal buttons"] },
  { id: "work-jacket", name: "Work Jacket", long: "Faded Taupe Work Jacket", price: 3299, cat: "jackets", cut: "cut-jacket", more: ["b-cat4"], sizes: tops, blurb: "A plain, sturdy layer in faded taupe that sits just below the waist.", details: ["Relaxed fit", "Faded taupe", "Chest pocket and two hand pockets"] },
  { id: "heavy-hoodie", name: "Heavy Hoodie", long: "Heavy Washed Black Hoodie", price: 2299, cat: "hoodies", cut: "cut-hoodie", more: ["b-cat3"], sizes: tops, blurb: "Thick fleece, a deep hood and dropped shoulders.", details: ["Oversized fit", "Washed black", "Front pouch pocket"] },
  { id: "boxy-tee", name: "Boxy Tee", long: "Boxy Cream Cotton Tee", price: 1299, cat: "t-shirts", cut: "cut-tee", more: ["b-cat2"], sizes: tops, blurb: "A square cut tee in cream with a tight ribbed neck.", details: ["Boxy fit, dropped shoulder", "Cream", "Ribbed neckline"] },
  { id: "washed-cap", name: "Washed Cap", price: 899, cat: "accessories", cut: "cut-cap", more: [], sizes: ["One size"], blurb: "A soft six panel cap in washed grey with a curved brim.", details: ["Unstructured crown", "Washed grey", "Adjustable back"] },
];

/* Which v4 model wears each product. Figures come as v4-mN-stand and v4-mN-pose. */
export const wornBy: Record<string, string> = {
  "baggy-denim": "v4-m3", "cargo-denim": "v4-m2", "wide-fit-denim": "v4-m5", "washed-loose-jean": "v4-m4",
  "vintage-jacket": "v4-m1", "work-jacket": "v4-m4", "heavy-hoodie": "v4-m2", "boxy-tee": "v4-m3", "washed-cap": "v4-m4",
};
export const figure = (id: string, pose: "stand" | "pose") => I(`${wornBy[id]}-${pose}`);

const build = (v: V): Product[] => seeds.map(({ photo, cut, more, long, ...s }) => {
  const [a, b] = v === "v1" ? ["a", "c"] : ["c", "a"];
  const shots = photo ? [`${a}-${photo}`, `${b}-${photo}`] : [cut!];
  const worn = v === "v4" ? [`${wornBy[s.id]}-stand`] : [];
  return { ...s, long: long ?? s.name, img: I(shots[0]), cutout: !photo, gallery: [shots[0], ...worn, ...shots.slice(1), ...more].map(I) };
});

export const catalog: Record<V, Product[]> = { v1: build("v1"), v3: build("v3"), v4: build("v4") };
const pick = (v: V, ids: string[]) => ids.map((id) => catalog[v].find((p) => p.id === id)!);

export const homeSeries = (v: V) => pick(v, ["baggy-denim", "cargo-denim", "wide-fit-denim", "work-jacket", "heavy-hoodie", "boxy-tee"]);
export const isCutout = (src: string) => /cut-|b-jacket|v4-m/.test(src);

export const categories = [
  { name: "Denim", slug: "denim", img: I("cut-jeans") },
  { name: "T-Shirts", slug: "t-shirts", img: I("cut-tee") },
  { name: "Hoodies", slug: "hoodies", img: I("cut-hoodie") },
  { name: "Jackets", slug: "jackets", img: I("cut-jacket") },
  { name: "Accessories", slug: "accessories", img: I("cut-cap") },
];

/* Every collection URL: /v1/shop, /v1/shop/denim, ... `tops` and `essentials` serve menu links. */
export const collections: Record<string, { name: string; cats: string[] | null }> = {
  all: { name: "All", cats: null },
  ...Object.fromEntries(categories.map((c) => [c.slug, { name: c.name, cats: [c.slug] }])),
  tops: { name: "Tops", cats: ["t-shirts", "hoodies"] },
  essentials: { name: "Essentials", cats: ["t-shirts", "hoodies", "accessories"] },
};
export const inCollection = (v: V, slug: string) => {
  const cats = collections[slug].cats;
  return cats ? catalog[v].filter((p) => cats.includes(p.cat)) : catalog[v];
};

/* Size used by the quick add buttons. It can be changed in the bag. */
export const defaultSize = (p: Product) => p.sizes[Math.floor((p.sizes.length - 1) / 2)];
export const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");
