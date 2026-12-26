import Image from "next/image";
import type { Post } from "@/lib/journal";

/* A blog post drawn as a hardback. Sizes are in cqw, so it scales with its container. */
export function Book({ post, className = "" }: { post: Pick<Post, "topic" | "cover">; className?: string }) {
  const { bg, ink, kind, word } = post.cover;
  return (
    <span aria-hidden="true" className={`@container relative block aspect-[7/10] ${className}`}>
      <span style={{ background: bg, color: ink }} className="absolute inset-0 block overflow-hidden rounded-[2px_5px_5px_2px] text-left font-tight [word-spacing:.08em] shadow-[0_1px_0_#ffffff66_inset,0_18px_36px_-14px_#0006]">
        <span className="absolute inset-y-0 left-0 z-10 w-[7cqw] bg-[linear-gradient(90deg,#0003,#ffffff2e_35%,#0000_70%,#0003)]" />
        <span className="absolute left-[13cqw] right-[7cqw] top-[7cqw] z-10 flex justify-between text-[5cqw] font-medium leading-none"><span>HALAF</span><span>{post.topic}</span></span>

        {kind === "big" && <span className="absolute left-[11cqw] top-[21cqw] text-[35cqw] font-bold leading-[.8] tracking-[-.07em]">{word}</span>}
        {kind === "ring" && (
          <span className="absolute inset-[24cqw_11cqw_auto_15cqw] grid aspect-square place-items-center rounded-full border-[1.6cqw] border-current p-[9cqw] text-center text-[9cqw] font-medium leading-[1.08] tracking-[-.03em]">{word}</span>
        )}
        {kind === "rules" && <>
          <span className="absolute left-[13cqw] top-[20cqw] w-[72cqw] text-[21cqw] font-semibold leading-[.9] tracking-[-.06em]">{word}</span>
          <span className="absolute inset-x-[13cqw] bottom-[9cqw] flex flex-col gap-[4cqw]">{[1, 2, 3, 4, 5].map((n) => <i key={n} style={{ height: `${n * 0.55}cqw` }} className="block bg-current" />)}</span>
        </>}
        {kind === "stitch" && <>
          <span className="absolute inset-[18cqw_9cqw_8cqw_14cqw] rounded-[2cqw] border-[.9cqw] border-dashed border-[#c8702f]" />
          <span className="absolute left-[20cqw] top-[26cqw] w-[50cqw] text-[22cqw] font-semibold leading-[.94] tracking-[-.06em]">{word}</span>
        </>}
        {kind === "photo" && <>
          <Image src="/images/v4-portrait.webp" alt="" fill sizes="260px" className="!inset-[34cqw_0_0_7cqw] !h-auto !w-[93cqw] object-cover object-top" />
          <span className="absolute left-[13cqw] top-[16cqw] whitespace-nowrap text-[14.5cqw] font-semibold leading-none tracking-[-.055em]">{word}</span>
        </>}
      </span>
    </span>
  );
}
