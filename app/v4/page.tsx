import { Hero } from "@/components/v4/hero";
import { IndexList } from "@/components/v4/index-list";
import { Nav } from "@/components/v4/nav";
import { posts } from "@/lib/journal";

const { topic, cover } = posts.find((p) => p.slug === "pick-a-fit")!;

/* Kept short on purpose: the hero, then the way into each page. */
export default function Home() {
  return (
    <div className="-mb-100 md:-mb-140">
      <Nav overHero />
      <Hero />
      <IndexList book={{ topic, cover }} />
    </div>
  );
}
