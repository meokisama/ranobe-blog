import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHead from "@/components/home/section-head";
import { Reveal } from "@/components/ui/reveal";
import { getPostsByCategory } from "@/lib/posts";
import { CATEGORIES } from "@/lib/site";

export function ChapterList() {
  return (
    <ol>
      {CATEGORIES.map((cat, i) => {
        const posts = getPostsByCategory(cat.slug);
        return (
          <Reveal as="li" key={cat.slug} delay={i * 0.05} className="border-b border-line">
            <Link
              href={`/blog/category/${cat.slug}`}
              className="group relative grid grid-cols-12 items-center gap-x-4 gap-y-3 overflow-hidden py-7 md:py-10"
            >
              <span
                aria-hidden
                className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-700 ease-out-expo group-hover:scale-y-100"
              />

              <span className="relative col-span-12 font-jp text-base text-accent transition-colors duration-500 group-hover:text-white md:col-span-2 md:pl-4 md:text-xl">
                {cat.kanji}
              </span>

              <span className="relative col-span-12 md:col-span-6">
                <span className="display block text-[clamp(1.9rem,4.6vw,4.2rem)] transition-[transform,color] duration-700 ease-out-expo group-hover:translate-x-3 group-hover:text-white">
                  {cat.name}
                </span>
                <span className="mt-3 block max-w-xl text-sm leading-relaxed text-muted transition-[transform,color] duration-700 ease-out-expo group-hover:translate-x-3 group-hover:text-white/80 md:text-[0.95rem]">
                  {cat.description}
                </span>
              </span>

              <span className="relative col-span-3 hidden h-24 items-center justify-end md:flex">
                {posts.slice(0, 3).map((p, j) => (
                  <span
                    key={p.slug}
                    className="relative -ml-8 h-20 w-28 shrink-0 overflow-hidden rounded-sm border border-white/20 opacity-0 shadow-xl transition-all duration-700 ease-out-expo group-hover:opacity-100"
                    style={{
                      transform: `translateY(${(j - 1) * 6}px) rotate(${(j - 1) * 5}deg)`,
                      transitionDelay: `${j * 60}ms`,
                    }}
                  >
                    <Image src={p.thumbnail} alt="" fill sizes="112px" className="object-cover" />
                  </span>
                ))}
              </span>

              <span className="relative col-span-12 flex items-center justify-between gap-4 md:col-span-1 md:justify-end md:pr-4">
                <span className="label text-muted transition-colors duration-500 group-hover:text-white md:hidden">{posts.length} bài viết</span>
                <span className="display hidden text-4xl tabular-nums transition-colors duration-500 group-hover:text-white md:block">{posts.length}</span>
                <ArrowUpRight className="size-5 transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:text-white md:hidden" strokeWidth={1.5} />
              </span>
            </Link>
          </Reveal>
        );
      })}
    </ol>
  );
}

export default function Chapters() {
  return (
    <section className="gutter pt-24 md:pt-36">
      <SectionHead jp="目次" title="Mục lục" href="/blog/category" cta="Xem chuyên mục" />
      <ChapterList />
    </section>
  );
}
