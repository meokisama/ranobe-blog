"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import ArrowLink from "@/components/ui/arrow-link";
import type { Post } from "@/lib/posts";
import { cn } from "@/lib/utils";

type Props = {
  caption: string;
  title: string;
  accent: string;
  description: string;
  href: string;
  backdrop: string;
  backdropJp?: boolean;
  season?: string;
  posts: Post[];
  closing: { eyebrow: string; title: string; accent: string; text: string };
};

export default function Reel({ caption, title, accent, description, href, backdrop, backdropJp, season, posts, closing }: Props) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const distance = useMotionValue(0);

  // Sets the height directly in a layout effect: Next scrolls to a `#hash` right after it, and a later change would move the target.
  useLayoutEffect(() => {
    const measure = () => {
      if (!section.current || !track.current) return;
      const overflow = Math.max(0, track.current.scrollWidth - window.innerWidth);
      distance.set(overflow);
      section.current.style.height = `calc(100svh + ${overflow}px)`;
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [distance]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(() => -scrollYProgress.get() * distance.get());
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section ref={section} className="relative mt-24 h-[100svh] md:mt-36">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <p
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-1/2 -translate-y-1/2 leading-none text-ink/[0.045]",
            backdropJp ? "right-[2vw] whitespace-nowrap font-jp text-[40vh] font-bold" : "display -right-[4vw] text-[62vh] italic",
          )}
        >
          {backdrop}
        </p>

        <div className="gutter relative flex items-end justify-between gap-6 pb-6 md:pb-9">
          <div>
            <p className="font-jp text-sm text-muted">{caption}</p>
            <h2 className="display mt-3 text-[clamp(2rem,5vw,4.4rem)]">
              {title} <em className="text-accent">{accent}</em>
            </h2>
          </div>
          <div className="hidden max-w-xs text-right md:block">
            <p className="text-sm leading-relaxed text-muted">{description}</p>
            <ArrowLink href={href} className="mt-4 inline-flex text-ink">
              <span className="link-underline pb-1">Mở chuyên mục</span>
            </ArrowLink>
          </div>
        </div>

        <motion.div ref={track} style={{ x }} className="relative flex w-max items-stretch gap-4 pl-[clamp(1rem,4vw,3.5rem)] pr-[12vw] will-change-transform md:gap-6">
          {season && (
            <div className="flex w-[22vw] min-w-28 max-w-52 flex-col justify-between border-l border-line pl-4 md:pl-5">
              <span className="label text-muted">Mùa</span>
              <span className="display text-[clamp(3rem,7vw,6.5rem)] italic leading-none text-accent">{season}</span>
            </div>
          )}

          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group relative block h-[clamp(300px,52svh,520px)] w-[clamp(210px,24vw,340px)] shrink-0 overflow-hidden rounded-sm bg-surface"
              draggable={false}
            >
              <Image
                src={post.thumbnail}
                alt={post.title}
                fill
                // A 3:2 cover fills the card's height and is cropped at the sides, so its width follows the height.
                sizes="78vh"
                className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.07]"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30 transition-opacity duration-500 group-hover:opacity-90" />

              {post.jp && (
                <span className="vertical-rl absolute right-4 top-4 max-h-[13rem] overflow-hidden font-jp text-[0.95rem] font-bold leading-snug tracking-[0.18em] text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)]">
                  {post.jp}
                </span>
              )}

              <h3 className="absolute inset-x-4 bottom-4 font-display text-[1.25rem] leading-[1.12] tracking-[-0.01em] text-balance text-white md:text-[1.45rem]">
                {post.title}
              </h3>
            </Link>
          ))}

          <Link
            href={href}
            className="group flex h-[clamp(300px,52svh,520px)] w-[clamp(240px,28vw,400px)] shrink-0 flex-col justify-between rounded-sm border border-line p-6 transition-colors duration-500 hover:border-accent hover:bg-accent hover:text-white md:p-8"
          >
            <span className="label text-muted transition-colors duration-500 group-hover:text-white/70">{closing.eyebrow}</span>
            <span>
              <span className="display block text-[clamp(2rem,3.6vw,3.4rem)]">
                {closing.title} <em>{closing.accent}</em>
              </span>
              <span className="mt-4 block text-sm leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/80">{closing.text}</span>
              <span className="mt-8 grid size-14 place-items-center rounded-full border border-current">
                <ArrowUpRight className="size-5 transition-transform duration-500 ease-out-expo group-hover:rotate-45" strokeWidth={1.5} />
              </span>
            </span>
          </Link>
        </motion.div>

        <div className="gutter mt-7 md:mt-10">
          <div className="relative h-px bg-line">
            <motion.div style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}
