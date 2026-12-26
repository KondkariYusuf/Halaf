/* Blog posts, shown as book covers on /v4/journal. All of this is sample writing to replace. */
export type Post = {
  slug: string; title: string; topic: string; minutes: number; intro: string; body: { h?: string; p: string }[];
  cover: { bg: string; ink: string; kind: "big" | "ring" | "photo" | "rules" | "stitch"; word: string };
};

export const posts: Post[] = [
  { slug: "wash-less", title: "Wash it less", topic: "Care", minutes: 3, cover: { bg: "#8fb0d9", ink: "#121a2e", kind: "rules", word: "Wash it less" },
    intro: "The best thing you can do for a pair of jeans is leave it alone for a while.",
    body: [
      { p: "Denim fades where you bend, sit and reach. Every wash softens those lines a little, so the more often you wash, the flatter the colour ends up." },
      { h: "Between washes", p: "Hang the pair somewhere with moving air overnight. Wipe small marks with a damp cloth and a drop of mild soap. That covers most weeks." },
      { h: "When it is time", p: "Turn the jeans inside out, use cold water and a short cycle, and let them dry flat or on a line. Skip the dryer. Heat is what shrinks cotton and tires the seams." },
    ] },
  { slug: "pick-a-fit", title: "Baggy, wide or cargo", topic: "Fit", minutes: 4, cover: { bg: "#2546b8", ink: "#ffffff", kind: "big", word: "FIT" },
    intro: "Three loose shapes that look alike on a hanger and nothing alike on a person.",
    body: [
      { h: "Baggy", p: "Room everywhere, most of it through the thigh. The hem gathers on the shoe. Wear it with something short or tucked so the shape reads." },
      { h: "Wide", p: "A straight line from hip to hem. It is the easiest of the three to dress up, because the leg hangs clean and the front stays flat." },
      { h: "Cargo", p: "Baggy with weight added at the pockets. Keep the top half plain and let the jeans do the talking." },
    ] },
  { slug: "one-jacket", title: "One jacket, all week", topic: "Style", minutes: 3, cover: { bg: "#e4ddd1", ink: "#151515", kind: "photo", word: "One jacket" },
    intro: "A denim jacket earns its place when you stop saving it for the weekend.",
    body: [
      { p: "Start with it open over a white tee and light jeans. The two blues do not need to match. A clear gap between them looks more deliberate than a near miss." },
      { p: "Midweek, wear it closed as a shirt and put a coat on top. By Friday, swap the jeans for black and let the jacket be the only denim in the outfit." },
    ] },
  { slug: "what-a-wash-does", title: "What a wash does", topic: "Fabric", minutes: 4, cover: { bg: "#151515", ink: "#f4f3f0", kind: "ring", word: "What a wash does to denim" },
    intro: "Raw, rinsed, stone, bleach. The same cloth, taken to different places.",
    body: [
      { p: "Indigo sits on the outside of the yarn and leaves the core white. That is why denim fades at all: rub the surface away and the white shows through." },
      { h: "Light and dark", p: "A rinse only takes off the loose dye. A stone wash knocks the surface about and brings out the grain. Bleach strips colour quickly and leaves a pale, even blue." },
      { h: "Choosing", p: "Dark washes hide wear and look sharper. Light washes already look lived in, so you can treat them that way from day one." },
    ] },
  { slug: "cuff-stack-crop", title: "Cuff, stack or crop", topic: "Style", minutes: 2, cover: { bg: "#c9d6e6", ink: "#1f2f57", kind: "stitch", word: "Cuff Stack Crop" },
    intro: "The last ten centimetres change the whole pair.",
    body: [
      { h: "Cuff", p: "One wide turn, not three thin ones. It shows the inside of the cloth and gives a loose leg an edge." },
      { h: "Stack", p: "Leave the extra length and let it fold on the shoe. This suits heavy denim and chunky soles." },
      { h: "Crop", p: "Cut just above the ankle bone and leave it raw. Wash once and the edge will fray by itself." },
    ] },
  { slug: "the-rivet", title: "The rivet", topic: "History", minutes: 3, cover: { bg: "#b9613a", ink: "#fff6ec", kind: "ring", word: "The rivet" },
    intro: "The smallest part of a pair of jeans is the reason we still wear them.",
    body: [
      { p: "In the early 1870s Jacob Davis, a tailor in Nevada, began putting copper rivets on the corners of work trouser pockets, where they always tore. He took the idea to his cloth supplier, Levi Strauss, and the two were granted a patent in 1873." },
      { p: "Work trousers became weekend trousers and then everyday ones. The job of the rivet has not changed. It holds the pocket on when you lean on it." },
    ] },
  { slug: "pack-one-pair", title: "Pack one pair", topic: "Travel", minutes: 2, cover: { bg: "#f7f6f3", ink: "#2546b8", kind: "big", word: "ONE" },
    intro: "Four days, one bag, one pair of jeans.",
    body: [
      { p: "Pick a mid or dark wash in a wide leg. It works for the flight, the walk and the dinner, and it does not show a day of sitting." },
      { p: "Wear them to travel so the heaviest thing you own is not in the bag. Hang them in the bathroom while the shower runs and the creases drop out." },
    ] },
];
