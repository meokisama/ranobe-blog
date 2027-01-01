import { SplitWords } from "@/components/ui/reveal";

export default function PageTitle({ jp, title, description, count }: { jp: string; title: string; description: string; count?: number }) {
  return (
    <header className="gutter relative overflow-hidden pb-12 pt-32 md:pb-16 md:pt-44">
      <p
        aria-hidden
        className="vertical-rl pointer-events-none absolute right-[clamp(1rem,4vw,3.5rem)] top-28 font-jp text-[clamp(4rem,11vw,10rem)] font-bold leading-none text-ink/[0.06] md:top-32"
      >
        {jp}
      </p>
      <h1 className="display max-w-[14ch] text-[clamp(3.2rem,10.5vw,10rem)] text-balance">
        <SplitWords text={title} onView={false} delay={0.1} />
      </h1>
      <div className="page-enter mt-8 max-w-2xl [animation-delay:0.35s]">
        <p className="leading-relaxed text-muted md:text-lg">{description}</p>
        {count !== undefined && <p className="mt-4 font-display text-lg italic text-accent">{count} bài viết</p>}
      </div>
    </header>
  );
}
