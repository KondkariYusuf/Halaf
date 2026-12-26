import type { Metadata } from "next";
import Link from "next/link";
import { Left, Right } from "@/components/icons";
import { Book } from "@/components/v4/book";
import { Motion } from "@/components/v4/motion";
import { wait } from "@/components/v4/wait";
import { Nav } from "@/components/v4/nav";
import { posts } from "@/lib/journal";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug)!;
  return { title: `${p.title} | HALAF journal`, description: p.intro };
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const i = posts.findIndex((x) => x.slug === slug);
  const p = posts[i];
  const next = posts[(i + 1) % posts.length];
  return (
    <>
      <Nav />
      <article className="grid gap-40 px-20 pt-90 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-[6vw] md:px-28 md:pt-120">
        <div className="md:sticky md:top-90 md:self-start">
          <Link href="/v4/journal#posts" className="inline-flex items-center gap-10 py-10 text-[15px] underline underline-offset-4 hover:text-blue"><Left className="size-15" />Journal</Link>
          <Motion className="mt-14 grid place-items-center bg-[#e4e7ed] py-40 md:py-[7svh]"><Book post={p} className="mo w-[min(56vw,300px)] md:w-[min(24vw,46svh)]" /></Motion>
        </div>
        <Motion at={0.05} className="max-w-660">
          <p className="text-[15px] text-ash">{p.topic}, {p.minutes} minute read</p>
          <h1 style={wait(0.1)} className="mo mt-12 text-[clamp(46px,6.4vw,100px)] font-bold leading-[.92] tracking-[-.06em]">{p.title}</h1>
          <p style={wait(0.3)} className="mo mt-24 text-[clamp(20px,1.8vw,26px)] leading-[1.35] tracking-[-.015em]">{p.intro}</p>
          <div style={wait(0.45)} className="mo mt-34 flex flex-col gap-18 text-[17px] leading-[1.62]">
            {p.body.map((b, n) => (
              <div key={n}>{b.h && <h2 className="mb-6 mt-14 text-[22px] font-semibold tracking-[-.02em]">{b.h}</h2>}<p>{b.p}</p></div>
            ))}
          </div>
          <Link href={`/v4/journal/${next.slug}`} className="group mt-50 flex items-center justify-between gap-20 border-t border-paper pt-20 transition hover:text-blue">
            <span className="text-[26px] font-semibold leading-[1.1] tracking-[-.035em]"><span className="mb-4 block text-[14px] font-normal tracking-normal text-ash">Next</span>{next.title}</span><Right className="size-24 shrink-0" />
          </Link>
        </Motion>
      </article>
    </>
  );
}
