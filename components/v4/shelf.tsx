import { posts } from "@/lib/journal";
import { Fan } from "./fan";

/* Sends only what the covers need to the browser, not the article text. */
export const Shelf = ({ delay }: { delay?: number }) => (
  <Fan delay={delay} posts={posts.map(({ slug, title, topic, minutes, cover }) => ({ slug, title, topic, minutes, cover }))} />
);
